import { JsonLd } from './JsonLd';
import { SITE_URL, NOMBRE_MARCA, PROVINCIA } from '../config/negocio';
import { type Propiedad, getTipoLabel, TipoPropiedad } from '../types/propiedad';

const tipoSchema = (tipo: number): string => {
    if (tipo === TipoPropiedad.Casa || tipo === TipoPropiedad.Quinta) return 'House';
    if (tipo === TipoPropiedad.Departamento || tipo === TipoPropiedad.Ph) return 'Apartment';
    return 'Accommodation';
};

/** Ficha de propiedad: RealEstateListing + Offer + BreadcrumbList. */
export const PropiedadJsonLd = ({ propiedad, path }: { propiedad: Propiedad; path: string }) => {
    const url = `${SITE_URL}${path}`;
    const esAlquiler = propiedad.estadoOperacion === 'Alquiler';
    const listado = esAlquiler ? 'alquileres' : 'ventas';
    const moneda = /usd/i.test(propiedad.moneda) ? 'USD' : 'ARS';
    const imagenes = (propiedad.imagenes ?? []).map(i => i.url).slice(0, 10);

    const unidad: Record<string, unknown> = {
        '@type': tipoSchema(propiedad.tipo),
        name: `${getTipoLabel(propiedad.tipo)} en ${esAlquiler ? 'alquiler' : 'venta'}: ${propiedad.titulo}`,
        address: {
            '@type': 'PostalAddress',
            streetAddress: propiedad.direccion,
            addressLocality: propiedad.ciudad || 'Paraná',
            addressRegion: PROVINCIA,
            addressCountry: 'AR',
        },
    };
    if (propiedad.superficieTotal > 0) unidad.floorSize = { '@type': 'QuantitativeValue', value: propiedad.superficieTotal, unitCode: 'MTK' };
    if (propiedad.ambientes > 0) unidad.numberOfRooms = propiedad.ambientes;
    if (propiedad.dormitorios > 0) unidad.numberOfBedrooms = propiedad.dormitorios;
    if (propiedad['baños'] > 0) unidad.numberOfBathroomsTotal = propiedad['baños'];
    if (typeof propiedad.latitud === 'number' && typeof propiedad.longitud === 'number') {
        unidad.geo = { '@type': 'GeoCoordinates', latitude: propiedad.latitud, longitude: propiedad.longitud };
    }

    const listing: Record<string, unknown> = {
        '@type': 'RealEstateListing',
        '@id': `${url}#listing`,
        url,
        name: propiedad.titulo,
        description: propiedad.descripcion?.trim() || undefined,
        datePosted: propiedad.fechaCreacion || undefined,
        image: imagenes.length ? imagenes : undefined,
        inLanguage: 'es-AR',
        mainEntity: unidad,
        provider: { '@id': `${SITE_URL}/#inmobiliaria` },
    };
    // Solo se publica el precio si está cargado ("Consultar precio" no lleva oferta)
    if (propiedad.precio > 0) {
        listing.offers = {
            '@type': 'Offer',
            price: propiedad.precio,
            priceCurrency: moneda,
            availability: 'https://schema.org/InStock',
            url,
            seller: { '@type': 'RealEstateAgent', name: NOMBRE_MARCA, '@id': `${SITE_URL}/#inmobiliaria` },
        };
    }

    const migas = {
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: esAlquiler ? 'Alquileres' : 'Ventas', item: `${SITE_URL}/${listado}` },
            { '@type': 'ListItem', position: 3, name: propiedad.titulo, item: url },
        ],
    };

    return <JsonLd data={{ '@context': 'https://schema.org', '@graph': [listing, migas] }} />;
};
