import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { getListado } from '../services/api';
import { type PropiedadListado, getTipoLabel } from '../types/propiedad';
import { Search, Home, Building, Key, Briefcase, MapPin } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PAGINAS } from '../seo/paginas.js';
import { NegocioJsonLd } from '../components/NegocioJsonLd';
import { CampoUbicacion } from '../components/CampoUbicacion';
import { FotoTarjeta } from '../components/FotoTarjeta';
import { ErrorReintento } from '../components/ErrorReintento';


export const HomePage = () => {
    const [destacadas, setDestacadas] = useState<PropiedadListado[]>([]);
    const [sinDestacadas, setSinDestacadas] = useState(false);
    const [errorCarga, setErrorCarga] = useState(false);
    const [intento, setIntento] = useState(0);
    const navigate = useNavigate();
    
    const [busquedaOperacion, setBusquedaOperacion] = useState("Venta");
    const [busquedaTipo, setBusquedaTipo] = useState("Todos");
    const [busquedaUbicacion, setBusquedaUbicacion] = useState("");
    const [barrios, setBarrios] = useState<string[]>([]);
    const [zonas, setZonas] = useState<{ nombre: string; cantidad: number }[]>([]);

    useEffect(() => {
        getListado().then((data: PropiedadListado[]) => {
            // Sugerencias del buscador: barrios y ciudades reales de las propiedades cargadas
            const lugares = data.flatMap(p => [p.barrio, p.ciudad]).map(l => l?.trim()).filter(Boolean);
            // Zonas reales del catálogo: el barrio (o la ciudad si no es Paraná y no tiene barrio), con cuántas propiedades hay
            const conteo = new Map<string, number>();
            for (const p of data) {
                const zona = p.barrio?.trim() || (p.ciudad?.trim() && p.ciudad.trim() !== 'Paraná' ? p.ciudad.trim() : '');
                if (zona) conteo.set(zona, (conteo.get(zona) ?? 0) + 1);
            }
            setZonas([...conteo].map(([nombre, cantidad]) => ({ nombre, cantidad }))
                .sort((a, b) => b.cantidad - a.cantidad || a.nombre.localeCompare(b.nombre, 'es')).slice(0, 10));
            setBarrios([...new Set(lugares)].sort((a, b) => a.localeCompare(b, 'es')));
            const soloDestacadas = data.filter(p => p.esDestacada === true);
            // Sin destacadas, se muestran las últimas cargadas para que la home no quede vacía
            const lista = soloDestacadas.length > 0 ? soloDestacadas : [...data].sort((a, b) => b.id - a.id);
            setSinDestacadas(soloDestacadas.length === 0);
            setDestacadas(lista.slice(0, 4));
        }).catch(() => setErrorCarga(true));
    }, [intento]);

    const handleBuscar = () => {
        const destino = busquedaOperacion === "Venta" ? "/ventas" : "/alquileres";
        const params = new URLSearchParams();
        if (busquedaUbicacion.trim()) params.set("q", busquedaUbicacion.trim());
        if (busquedaTipo !== "Todos") params.set("tipo", busquedaTipo);
        const query = params.toString();
        navigate(query ? `${destino}?${query}` : destino);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-body">
            <SEO title={PAGINAS['/'].title} description={PAGINAS['/'].description} />
            
            <NegocioJsonLd />

            <h1 className="sr-only">Inmobiliaria Bottazzi: venta y alquiler de propiedades en Paraná, Entre Ríos</h1>
            <Hero />

            {/* Buscador Rápido */}
            <div className="container mx-auto px-8 md:px-16 lg:px-32 -mt-10 relative z-40">
                <div className="bg-white p-8 rounded-xl shadow-2xl border border-brand-light/30 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                    <div>
                        <label className="block text-xs font-bold text-brand-muted uppercase mb-2">Operación</label>
                        <select 
                            value={busquedaOperacion}
                            onChange={(e) => setBusquedaOperacion(e.target.value)}
                            aria-label="Seleccionar tipo de operación"
                            className="w-full bg-gray-50 border border-brand-light text-brand-dark rounded-lg p-3 outline-none focus:ring-2 focus:ring-brand-primary transition"
                        >
                            <option value="Venta">Venta</option>
                            <option value="Alquiler">Alquiler</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-brand-muted uppercase mb-2">Tipo</label>
                        <select 
                            value={busquedaTipo}
                            onChange={(e) => setBusquedaTipo(e.target.value)}
                            className="w-full bg-gray-50 border border-brand-light text-brand-dark rounded-lg p-3 outline-none focus:ring-2 focus:ring-brand-primary transition"
                            aria-label="Seleccionar tipo de propiedad"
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
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-brand-muted uppercase mb-2">Ubicación</label>
                        <CampoUbicacion
                            value={busquedaUbicacion}
                            onChange={setBusquedaUbicacion}
                            opciones={barrios}
                            placeholder="Barrio, ciudad o calle"
                            ariaLabel="Ingresar ubicacion"
                            onEnter={handleBuscar}
                            claseInput="w-full bg-gray-50 border border-brand-light text-brand-dark rounded-lg p-3 outline-none focus:ring-2 focus:ring-brand-primary transition"
                        />
                    </div>
                    <button 
                        onClick={handleBuscar}
                        className="bg-brand-primary text-white p-3 rounded-lg font-bold hover:bg-brand-dark transition flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20"
                    >
                        <Search className="w-5 h-5" /> BUSCAR
                    </button>
                </div>
            </div>

            {/* Servicios */}
            <section className="py-24 container mx-auto px-8 md:px-16 lg:px-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: Home, title: "Ventas", text: "Te acompañamos en el proceso de compra-venta.", link: "/ventas" },
                        { icon: Building, title: "Alquiler", text: "Opciones verificadas para tu próximo hogar.", link: "/alquileres" },
                        { icon: Briefcase, title: "Tasación", text: "Valoramos tu propiedad con criterio profesional.", link: "/tasaciones" },
                        { icon: Key, title: "Administración", text: "Gestionamos tus rentas sin preocupaciones.", link: "/contacto" },
                    ].map((item, i) => (
                        <Link 
                            to={item.link} 
                            key={i} 
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-light/20 group text-center block"
                        >
                            <div className="w-16 h-16 bg-brand-light/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary transition-colors duration-300">
                                <item.icon className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h2 className="font-display text-xl font-bold text-brand-dark mb-3 uppercase tracking-wide group-hover:text-brand-primary transition-colors">
                                {item.title}
                            </h2>
                            <p className="text-brand-muted text-sm leading-relaxed">
                                {item.text}
                            </p>
                            <div className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-brand-primary opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                                Saber más →
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Destacadas */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-8 md:px-16 lg:px-32">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-brand-secondary font-bold tracking-wider uppercase text-sm">Oportunidades</span>
                            <h2 className="font-display text-3xl md:text-5xl text-brand-dark mt-2">{sinDestacadas ? "Últimas propiedades" : "Propiedades destacadas"}</h2>
                        </div>
                    </div>
                    
                    {errorCarga && <ErrorReintento mensaje="No pudimos cargar las propiedades. Revisá tu conexión y probá de nuevo." onReintentar={() => { setErrorCarga(false); setIntento(n => n + 1); }} />}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {destacadas.map(prop => (
                            <Link to={`/propiedades/${prop.slug}`} key={prop.id} className="bg-white border border-brand-light/20 rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden block">
                                <div className="h-48 bg-gray-200 overflow-hidden relative">
                                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-brand-dark text-[10px] font-bold px-3 py-1 rounded shadow-sm z-20 uppercase tracking-wider">
                                        {getTipoLabel(prop.tipo)}
                                    </span>
                                    <span className={`absolute top-3 right-3 text-white text-[10px] font-bold px-3 py-1 rounded shadow-sm z-20 uppercase tracking-wider ${prop.estadoOperacion === 'Venta' ? 'bg-brand-primary' : 'bg-brand-secondary'}`}>
                                        {prop.estadoOperacion || "Venta"}
                                    </span>

                                    <FotoTarjeta propiedad={prop} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw" />
                                </div>
                                
                                <div className="p-5">
                                    <h3 className="font-display text-lg text-brand-dark mb-1 truncate group-hover:text-brand-primary transition-colors">{prop.titulo}</h3>
                                    <p className="text-brand-muted text-xs mb-4 flex items-center gap-1 truncate font-body">
                                        <MapPin className="w-3 h-3 text-brand-primary" /> {prop.direccion}
                                    </p>
                                    <div className="flex justify-between items-end border-t border-brand-light/20 pt-4">
                                        <span className="text-xl font-bold text-brand-primary">
                                            {prop.precio > 0 ? `${prop.moneda} ${prop.precio.toLocaleString('es-AR')}` : "Consultar precio"}
                                        </span>
                                        <div className="text-xs font-semibold text-brand-secondary bg-brand-light/20 px-2 py-1 rounded">
                                            {prop.ambientes} Amb
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            {/* Zonas y especialidad (señal local en el contenido principal) */}
            <section className="py-20 bg-gray-50" aria-labelledby="titulo-zonas">
                <div className="container mx-auto px-8 md:px-16 lg:px-32">
                    <div className="text-center mb-12">
                        <span className="text-brand-secondary font-bold tracking-wider uppercase text-sm">Conocemos Paraná</span>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                        <div>
                            <h2 id="titulo-zonas" className="font-display text-3xl md:text-5xl text-brand-dark mb-6">Propiedades en Paraná y alrededores</h2>
                            <p className="text-brand-muted text-lg leading-relaxed">
                                En <strong className="text-brand-dark">Inmobiliaria Bottazzi</strong> nos especializamos en propiedades de Paraná y alrededores:
                                venta, alquiler y administración de propiedades, con atención personalizada y conocimiento profundo del mercado local.
                            </p>
                        </div>
                        {zonas.length > 0 && (
                            <div>
                                <p className="text-sm font-bold uppercase tracking-widest text-brand-dark mb-4">Zonas donde tenemos propiedades</p>
                                <ul className="flex flex-wrap gap-3">
                                    {zonas.map(z => (
                                        <li key={z.nombre}>
                                            <Link
                                                to={`/ventas?q=${encodeURIComponent(z.nombre)}`}
                                                className="inline-flex items-center gap-2 bg-white border border-brand-light/60 rounded-full px-4 py-2 text-sm font-bold text-brand-dark hover:border-brand-primary hover:text-brand-primary transition"
                                            >
                                                <MapPin className="w-4 h-4 text-brand-primary" aria-hidden="true" /> {z.nombre}
                                                <span className="text-brand-muted font-normal">({z.cantidad})</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};