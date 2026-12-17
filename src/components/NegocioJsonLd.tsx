import { Helmet } from 'react-helmet-async';

import { SITE_URL, NOMBRE_MARCA, TELEFONO_TEL, EMAIL, DIRECCION, CIUDAD, PROVINCIA, INSTAGRAM_URL, FACEBOOK_URL } from '../config/negocio';

// Datos estructurados (schema.org) de la inmobiliaria para Google.
// Los datos de contacto son los mismos que se muestran en el pie y en /contacto.
// PENDIENTE (confirmar con el dueño y agregar): horarios de atención (openingHoursSpecification),
// código postal (address.postalCode) y coordenadas (geo).
const datosEstructurados = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "RealEstateAgent",
            "@id": `${SITE_URL}/#inmobiliaria`,
            "name": NOMBRE_MARCA,
            "alternateName": "Bottazzi Inmobiliaria",
            "url": `${SITE_URL}/`,
            "logo": `${SITE_URL}/logo-claro-sin-fondo.png`,
            "image": `${SITE_URL}/og-default.jpg`,
            "description": "Inmobiliaria en Paraná, Entre Ríos: venta, alquiler, tasación y administración de propiedades.",
            "telephone": TELEFONO_TEL,
            "email": EMAIL,
            "address": {
                "@type": "PostalAddress",
                "streetAddress": DIRECCION,
                "addressLocality": CIUDAD,
                "addressRegion": PROVINCIA,
                "addressCountry": "AR"
            },
            "areaServed": [
                { "@type": "City", "name": "Paraná" },
                { "@type": "City", "name": "Oro Verde" },
                { "@type": "City", "name": "Piedras Blancas" }
            ],
            "sameAs": [
                INSTAGRAM_URL,
                FACEBOOK_URL
            ]
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            "url": `${SITE_URL}/`,
            "name": NOMBRE_MARCA,
            "inLanguage": "es-AR",
            "publisher": { "@id": `${SITE_URL}/#inmobiliaria` }
        }
    ]
};

export const NegocioJsonLd = () => (
    <Helmet>
        <script type="application/ld+json">{JSON.stringify(datosEstructurados)}</script>
    </Helmet>
);
