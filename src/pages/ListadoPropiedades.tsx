import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getListado } from '../services/api';
import { getTipoLabel, type PropiedadListado } from '../types/propiedad';
import { Filter, Search, MapPin, Bed, Bath, Car, ChevronDown, Loader2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PAGINAS } from '../seo/paginas.js';
import { FotoTarjeta } from '../components/FotoTarjeta';
import { ListadoJsonLd } from '../components/ListadoJsonLd';
import { ErrorReintento } from '../components/ErrorReintento';

const POR_PAGINA = 12;
type Orden = 'reciente' | 'precio-asc' | 'precio-desc';

export const ListadoPropiedades = ({ operacion }: { operacion: 'Venta' | 'Alquiler' }) => {
  const esAlquiler = operacion === 'Alquiler';
  const ruta = esAlquiler ? '/alquileres' : '/ventas';
  const seoPagina = PAGINAS[ruta];

  const [searchParams, setSearchParams] = useSearchParams();
  const [propiedades, setPropiedades] = useState<PropiedadListado[]>([]);
  const [cargando, setLoading] = useState(true);
  const [errorCarga, setErrorCarga] = useState(false);
  const [intento, setIntento] = useState(0);

  // Los filtros viven en la URL (?q=&tipo=&min=&max=&dorm=&orden=&pagina=): se pueden compartir y sobreviven a recargar
  const filtroTexto = searchParams.get('q') ?? '';
  const filtroTipo = searchParams.get('tipo') ?? 'Todos';
  const precioMin = searchParams.get('min') ?? '';
  const precioMax = searchParams.get('max') ?? '';
  const dormitorios = searchParams.get('dorm') ?? 'Cualq.';
  const orden = (searchParams.get('orden') ?? 'reciente') as Orden;
  const paginaNum = Math.max(1, Number(searchParams.get('pagina')) || 1);

  const actualizar = (cambios: Record<string, string>) => {
    const siguiente = new URLSearchParams(searchParams);
    for (const [clave, valor] of Object.entries(cambios)) {
        const porDefecto = valor === '' || valor === 'Todos' || valor === 'Cualq.' || (clave === 'orden' && valor === 'reciente') || (clave === 'pagina' && valor === '1');
        if (porDefecto) siguiente.delete(clave); else siguiente.set(clave, valor);
    }
    if (!('pagina' in cambios)) siguiente.delete('pagina'); // al cambiar un filtro se vuelve a la primera página
    setSearchParams(siguiente, { replace: true });
  };
  const limpiar = () => setSearchParams({}, { replace: true });

  useEffect(() => {
    let activo = true;
    getListado()
        .then(data => {
            if (!activo) return;
            setPropiedades(data.filter(p => esAlquiler ? p.estadoOperacion === 'Alquiler' : (p.estadoOperacion === 'Venta' || !p.estadoOperacion)));
        })
        .catch(() => { if (activo) setErrorCarga(true); })
        .finally(() => { if (activo) setLoading(false); });
    return () => { activo = false; };
  }, [esAlquiler, intento]);

  const barrios = useMemo(
    () => [...new Set(propiedades.map(p => p.barrio?.trim()).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'es')),
    [propiedades]
  );

  const filtradas = useMemo(() => {
    const texto = filtroTexto.trim().toLowerCase();
    let resultado = propiedades.filter(p => {
        if (texto && !`${p.ciudad} ${p.barrio} ${p.direccion}`.toLowerCase().includes(texto)) return false;
        if (filtroTipo !== 'Todos' && getTipoLabel(p.tipo) !== filtroTipo) return false;
        if (precioMin && p.precio < Number(precioMin)) return false;
        if (precioMax && p.precio > Number(precioMax)) return false;
        if (dormitorios === '4+' && p.dormitorios < 4) return false;
        if (dormitorios !== 'Cualq.' && dormitorios !== '4+' && p.dormitorios !== Number(dormitorios)) return false;
        return true;
    });
    if (orden === 'precio-asc' || orden === 'precio-desc') {
        const signo = orden === 'precio-asc' ? 1 : -1;
        // Las propiedades con "Consultar" (precio 0) quedan siempre al final
        resultado = [...resultado].sort((x, y) => {
            if (x.precio <= 0 && y.precio <= 0) return 0;
            if (x.precio <= 0) return 1;
            if (y.precio <= 0) return -1;
            return (x.precio - y.precio) * signo;
        });
    }
    return resultado;
  }, [propiedades, filtroTexto, filtroTipo, precioMin, precioMax, dormitorios, orden]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  const paginaActual = Math.min(paginaNum, totalPaginas);
  const visibles = filtradas.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA);
  const irAPagina = (n: number) => { actualizar({ pagina: String(n) }); window.scrollTo({ top: 0 }); };

  if (cargando) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white">
            <Loader2 className="w-12 h-12 text-brand-primary animate-spin mb-4" />
            <p className="font-body text-xs uppercase tracking-[0.3em] text-brand-muted animate-pulse">
                {esAlquiler ? 'Buscando propiedades en alquiler...' : 'Buscando propiedades en venta...'}
            </p>
        </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-12 font-body">
        <SEO title={seoPagina.title} description={seoPagina.description} />
        {propiedades.length > 0 && <ListadoJsonLd nombre={esAlquiler ? "Propiedades en alquiler" : "Propiedades en venta"} path={ruta} propiedades={propiedades} />}

        <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* Lateral de Filtros */}
                <aside className="lg:w-1/4">
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-light/20 sticky top-32">
                        <div className="flex justify-between items-center mb-8">
                            <p className="font-display text-xl text-brand-dark flex items-center gap-2">
                                <Filter className="w-5 h-5 text-brand-primary" /> Filtros
                            </p>
                            <button 
                                onClick={limpiar} 
                                className="text-[14px] uppercase tracking-widest text-brand-primary font-bold hover:opacity-70 transition"
                            >
                                Limpiar
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[14px] font-bold text-brand-muted uppercase mb-2 block tracking-widest">Ubicación</label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted w-4 h-4" />
                                    <input 
                                        type="text" 
                                        placeholder="Ciudad o calle..." 
                                        className="w-full pl-9 pr-3 py-2.5 border border-brand-light/50 rounded-lg text-sm focus:ring-1 focus:ring-brand-primary outline-none transition bg-gray-50"
                                        value={filtroTexto}
                                        onChange={e => actualizar({ q: e.target.value })}
                                        list="barrios-lista"
                                    />
                                    <datalist id="barrios-lista">{barrios.map(b => <option key={b} value={b} />)}</datalist>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-bold text-brand-muted uppercase mb-2 block tracking-widest">Tipo</label>
                                <div className="relative">
                                    <select 
                                        className="w-full pl-3 pr-8 py-2.5 border border-brand-light/50 rounded-lg text-sm appearance-none bg-gray-50 focus:ring-1 focus:ring-brand-primary outline-none text-brand-dark"
                                        value={filtroTipo}
                                        onChange={e => actualizar({ tipo: e.target.value })}
                                    >
                                        <option>Todos</option>
                                        <option>Casa</option>
                                        <option>Departamento</option>
                                        <option>Terreno</option>
                                        <option>Local</option>
                                        <option>Oficina</option>
                                        <option>Ph</option>
                                        <option>Galpon</option>
                                        <option>Campo</option>
                                        <option>Quinta</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted w-4 h-4 pointer-events-none" />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-bold text-brand-muted uppercase mb-2 block tracking-widest">Presupuesto</label>
                                <div className="flex gap-2">
                                    <input type="number" placeholder="Min" className="w-1/2 px-3 py-2.5 border border-brand-light/50 rounded-lg text-sm outline-none focus:ring-1 focus:ring-brand-primary bg-gray-50" value={precioMin} onChange={e => actualizar({ min: e.target.value })} />
                                    <input type="number" placeholder="Max" className="w-1/2 px-3 py-2.5 border border-brand-light/50 rounded-lg text-sm outline-none focus:ring-1 focus:ring-brand-primary bg-gray-50" value={precioMax} onChange={e => actualizar({ max: e.target.value })} />
                                </div>
                            </div>
                            
                            <div>
                                <label className="text-sm font-bold text-brand-muted uppercase mb-2 block tracking-widest">Dormitorios</label>
                                <div className="flex flex-wrap gap-2">
                                    {["Cualq.", "1", "2", "3", "4+"].map(opt => (
                                        <button 
                                            key={opt}
                                            onClick={() => actualizar({ dorm: opt })}
                                            className={`px-3 py-1.5 text-sm font-bold rounded border transition-all ${dormitorios === opt ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white text-brand-muted border-brand-light hover:border-brand-primary'}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Listado de Propiedades */}
                <main className="lg:w-3/4">
                    <div className="mb-10 border-b border-brand-light/20 pb-6">
                        <h1 className="font-display text-4xl md:text-5xl text-brand-dark mb-2">{esAlquiler ? "Alquileres" : "Ventas"}</h1>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <p className="text-brand-muted text-sm font-body italic">{filtradas.length} {filtradas.length === 1 ? 'propiedad seleccionada' : 'propiedades seleccionadas'} para vos.</p>
                            <label className="flex items-center gap-2 text-sm font-bold text-brand-muted uppercase tracking-widest">
                                Ordenar
                                <select
                                    value={orden}
                                    onChange={e => actualizar({ orden: e.target.value })}
                                    className="pl-3 pr-8 py-2 border border-brand-light/50 rounded-lg text-sm bg-gray-50 focus:ring-1 focus:ring-brand-primary outline-none text-brand-dark normal-case tracking-normal font-normal"
                                >
                                    <option value="reciente">Más recientes</option>
                                    <option value="precio-asc">Menor precio</option>
                                    <option value="precio-desc">Mayor precio</option>
                                </select>
                            </label>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {visibles.map((prop, indice) => (
                            <Link to={`/propiedades/${prop.slug}`} key={prop.id} className="bg-white rounded-2xl shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 border border-brand-light/10 overflow-hidden group flex flex-col">
                                <div className="h-64 relative overflow-hidden shrink-0">
                                    <FotoTarjeta propiedad={prop} prioridad={indice === 0} sizes="(min-width: 768px) 45vw, 100vw" />
                                    
                                    <div className="absolute top-4 left-4 z-10"> 
                                        <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-brand-dark uppercase tracking-[0.1em] shadow-sm border border-brand-light/20">
                                            {getTipoLabel(prop.tipo)}
                                        </span>
                                    </div>
                                    <span className={`absolute top-4 right-4 px-3 py-1 rounded text-[10px] font-bold uppercase z-10 text-white shadow-sm ${esAlquiler ? 'bg-brand-secondary' : 'bg-brand-primary'} tracking-widest`}>
                                        {esAlquiler ? 'ALQUILER' : 'VENTA'}
                                    </span>
                                </div>

                                <div className="p-6 flex flex-col grow">
                                    <h2 className="font-display text-xl text-brand-dark mb-1 truncate group-hover:text-brand-primary transition-colors uppercase tracking-tight">{prop.titulo}</h2>
                                    <p className="text-brand-muted text-sm mb-6 flex items-center gap-1 font-body">
                                        <MapPin className="w-3.5 h-3.5 text-brand-primary" /> {prop.direccion}
                                    </p>
                                    
                                    <div className="grid grid-cols-3 gap-4 text-brand-dark text-sm uppercase font-bold tracking-widest mb-6 border-y border-brand-light/10 py-4">
                                        <div className="flex flex-col items-center gap-1 border-r border-brand-light/20"><Bed className="w-5 h-5 text-brand-primary" /> {prop.dormitorios}</div>
                                        <div className="flex flex-col items-center gap-1 border-r border-brand-light/20"><Bath className="w-5 h-5 text-brand-primary" /> {prop.baños}</div>
                                        <div className="flex flex-col items-center gap-1"><Car className="w-5 h-5 text-brand-primary" /> {prop.cocheras}</div>
                                    </div>

                                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-brand-light/10 pt-4">
                                        <div className="flex flex-col">
                                            <span className="text-xl md:text-lg lg:text-2xl font-body font-bold text-brand-primary truncate">
                                                {prop.precio > 0 ? `${prop.moneda} ${prop.precio.toLocaleString('es-AR')}` : "Consultar"}
                                            </span>
                                            {esAlquiler && (prop.pagaExpensas || prop.pagaTasas) && (
                                                <div className="flex gap-1 text-[9px] font-bold text-brand-muted uppercase tracking-widest mt-0.5">
                                                    {prop.pagaExpensas && <span>+ EXPENSAS</span>}
                                                    {prop.pagaExpensas && prop.pagaTasas && <span>|</span>}
                                                    {prop.pagaTasas && <span>+ TASAS</span>}
                                                </div>
                                            )}
                                        </div>
                                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-secondary border-b-2 border-brand-light/30 pb-1 whitespace-nowrap group-hover:border-brand-primary transition-all">
                                            Ver Ficha
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    {totalPaginas > 1 && (
                        <nav aria-label="Paginación" className="flex flex-wrap items-center justify-center gap-2 mt-12">
                            <button type="button" disabled={paginaActual === 1} onClick={() => irAPagina(paginaActual - 1)}
                                className="px-4 py-2 text-sm font-bold uppercase tracking-widest rounded border border-brand-light bg-white text-brand-muted hover:border-brand-primary disabled:opacity-40 disabled:hover:border-brand-light transition-all">
                                Anterior
                            </button>
                            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(n => (
                                <button key={n} type="button" onClick={() => irAPagina(n)} aria-current={n === paginaActual ? 'page' : undefined}
                                    className={`px-3.5 py-2 text-sm font-bold rounded border transition-all ${n === paginaActual ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white text-brand-muted border-brand-light hover:border-brand-primary'}`}>
                                    {n}
                                </button>
                            ))}
                            <button type="button" disabled={paginaActual === totalPaginas} onClick={() => irAPagina(paginaActual + 1)}
                                className="px-4 py-2 text-sm font-bold uppercase tracking-widest rounded border border-brand-light bg-white text-brand-muted hover:border-brand-primary disabled:opacity-40 disabled:hover:border-brand-light transition-all">
                                Siguiente
                            </button>
                        </nav>
                    )}
                    {errorCarga && <ErrorReintento mensaje="No pudimos cargar las propiedades. Revisá tu conexión y probá de nuevo." onReintentar={() => { setErrorCarga(false); setLoading(true); setIntento(n => n + 1); }} />}
                    {!errorCarga && filtradas.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-brand-light/40">
                            <p className="text-brand-muted font-body text-xl italic">No encontramos propiedades que coincidan con tu búsqueda.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    </div>
  );
};