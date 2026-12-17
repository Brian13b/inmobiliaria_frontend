// Título, descripción e imagen de cada propiedad para buscadores y vistas previas.
// Los usa la ficha (React) y el prerender, así ambos dicen exactamente lo mismo.

// Numeración de tipos que usa el sitio (ver src/types/propiedad.ts)
export const TIPO_LABELS = ["Casa", "Departamento", "Terreno", "Local", "Oficina", "Ph", "Galpon", "Campo", "Quinta"];
export const tipoLabel = (tipo) => TIPO_LABELS[tipo] ?? "Propiedad";

export const rutaPropiedad = (slug) => `/propiedades/${encodeURIComponent(slug)}`;

export const seoDePropiedad = (p) => {
    const tipo = tipoLabel(p.tipo);
    const operacion = p.estadoOperacion === 'Alquiler' ? 'alquiler' : 'venta';
    const zona = [p.barrio?.trim(), p.ciudad?.trim() || 'Paraná'].filter(Boolean).join(', ');
    const base = `${tipo} en ${operacion} en ${zona}`;
    const conDorm = `${base} · ${p.dormitorios} dorm | Bottazzi`;
    // Los dormitorios se agregan solo si el título entra en ~60 caracteres (límite visible en Google)
    const title = p.dormitorios > 0 && conDorm.length <= 60 ? conDorm : `${base} | Bottazzi`;
    const detalles = [
        p.superficieTotal > 0 ? `${p.superficieTotal} m²` : '',
        p.ambientes > 0 ? `${p.ambientes} amb.` : '',
        p.precio > 0 ? `${p.moneda} ${p.precio.toLocaleString('es-AR')}` : 'Consultar precio',
    ].filter(Boolean).join(', ');
    const description = `${tipo} en ${operacion} en ${p.direccion ? `${p.direccion.trim()}, ` : ''}${zona}. ${detalles}. Ficha completa y fotos en Inmobiliaria Bottazzi.`;
    return { title, description, image: p.imagenes?.[0]?.url || undefined };
};
