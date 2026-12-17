import { JsonLd } from './JsonLd';
import { SITE_URL } from '../config/negocio';
import type { PropiedadListado } from '../types/propiedad';

/** Listados (/ventas, /alquileres): ItemList con las propiedades + BreadcrumbList. */
export const ListadoJsonLd = ({ nombre, path, propiedades }: { nombre: string; path: string; propiedades: PropiedadListado[] }) => (
    <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: nombre, item: `${SITE_URL}${path}` },
                ],
            },
            {
                '@type': 'ItemList',
                name: nombre,
                numberOfItems: propiedades.length,
                itemListElement: propiedades.slice(0, 50).map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p.titulo,
                    url: `${SITE_URL}/propiedades/${encodeURIComponent(p.slug)}`,
                })),
            },
        ],
    }} />
);
