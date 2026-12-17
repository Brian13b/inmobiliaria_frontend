// Prerender de metadatos + sitemap. Se ejecuta después de `vite build` (ver "build" en package.json).
//
// Para cada página fija y cada propiedad activa genera un HTML con su propio <title>, descripción,
// canonical y etiquetas Open Graph/Twitter ya escritos, así WhatsApp, Facebook y Google los ven
// sin ejecutar JavaScript. La app de React sigue funcionando igual: al cargar, SEO.tsx reemplaza
// estas etiquetas (todas llevan data-seo-default). También genera sitemap.xml desde la API.
//
// Uso: node scripts/prerender.mjs [carpeta-dist]
// Si la API no responde, el build NO falla: quedan las páginas fijas y el sitemap anterior.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL, NOMBRE_MARCA, IMAGEN_POR_DEFECTO, esCloudinary, toOgImage, canonicalDe } from '../src/seo/comun.js';
import { PAGINAS } from '../src/seo/paginas.js';
import { seoDePropiedad, rutaPropiedad } from '../src/seo/propiedadSeo.js';

const dist = path.resolve(process.argv[2] ?? 'dist');
const API_URL = (process.env.VITE_API_URL || 'https://inmobiliariabackend-production-7320.up.railway.app/api').replace(/\/$/, '');

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const metadatos = ({ title, description, ruta, image }) => {
    const imagen = image ? toOgImage(image) : IMAGEN_POR_DEFECTO;
    const medidas = imagen === IMAGEN_POR_DEFECTO || esCloudinary(imagen);
    const tags = [
        `<meta name="description" content="${esc(description)}" />`,
        `<link rel="canonical" href="${esc(canonicalDe(ruta))}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:locale" content="es_AR" />`,
        `<meta property="og:site_name" content="${esc(NOMBRE_MARCA)}" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(description)}" />`,
        `<meta property="og:url" content="${esc(canonicalDe(ruta))}" />`,
        `<meta property="og:image" content="${esc(imagen)}" />`,
        ...(medidas ? [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`] : []),
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(title)}" />`,
        `<meta name="twitter:description" content="${esc(description)}" />`,
        `<meta name="twitter:image" content="${esc(imagen)}" />`,
    ];
    return tags.map((t) => t.replace(/^<(meta|link)/, '<$1 data-seo-default')).join('\n    ');
};

const generarHtml = (plantilla, pagina) => {
    const { title, description, ruta } = pagina;
    let html = plantilla
        // se quitan los metadatos genéricos de index.html y se escriben los de esta página
        .replace(/^[ \t]*<meta data-seo-default[^>]*>\r?\n/gm, '')
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
    html = html.replace('</head>', `    ${metadatos(pagina)}\n  </head>`);
    // Contenido mínimo para quien no ejecuta JavaScript (React lo reemplaza al montar)
    const noscript = `<noscript>\n      <h1>${esc(title)}</h1>\n      <p>${esc(description)}</p>\n      <p><a href="/ventas">Propiedades en venta</a> · <a href="/alquileres">Alquileres</a> · <a href="/tasaciones">Tasaciones</a> · <a href="/contacto">Contacto</a></p>\n    </noscript>`;
    return html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscript}`);
};

const escribir = async (ruta, html) => {
    const destino = ruta === '/' ? path.join(dist, 'index.html') : path.join(dist, ruta.replace(/^\//, ''), 'index.html');
    await mkdir(path.dirname(destino), { recursive: true });
    await writeFile(destino, html, 'utf8');
};

const plantilla = await readFile(path.join(dist, 'index.html'), 'utf8');

// 1) Páginas fijas (no dependen de la API)
for (const [ruta, { title, description }] of Object.entries(PAGINAS)) {
    await escribir(ruta, generarHtml(plantilla, { title, description, ruta }));
}
console.log(`prerender: ${Object.keys(PAGINAS).length} páginas fijas`);

// 2) Propiedades activas + sitemap (dependen de la API)
let propiedades = [];
try {
    const respuesta = await fetch(`${API_URL}/Propiedades/activas`, { signal: AbortSignal.timeout(30000) });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    propiedades = await respuesta.json();
} catch (error) {
    console.warn(`prerender: no se pudo leer la API (${error.message}). Se mantienen las páginas fijas y el sitemap anterior.`);
    process.exit(0);
}

let generadas = 0;
for (const p of propiedades) {
    // Solo slugs "limpios": los viejos con tildes quedan resueltos por la app (y se normalizan en el backend)
    if (!p.slug || !/^[a-z0-9-]+$/.test(p.slug)) continue;
    const { title, description, image } = seoDePropiedad(p);
    const ruta = rutaPropiedad(p.slug);
    await escribir(ruta, generarHtml(plantilla, { title, description, ruta, image }));
    generadas++;
}
console.log(`prerender: ${generadas} de ${propiedades.length} propiedades`);

const urls = [...Object.keys(PAGINAS).map((r) => canonicalDe(r)), ...propiedades.filter((p) => p.slug).map((p) => canonicalDe(rutaPropiedad(p.slug)))];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
console.log(`prerender: sitemap.xml con ${urls.length} URLs (${SITE_URL})`);
