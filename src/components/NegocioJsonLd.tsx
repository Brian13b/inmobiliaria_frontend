import { Helmet } from 'react-helmet-async';

const SITE_URL = "https://www.inmobiliariabottazzi.com.ar";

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
            "name": "Inmobiliaria Bottazzi",
            "alternateName": "Bottazzi Inmobiliaria",
            "url": `${SITE_URL}/`,
            "logo": `${SITE_URL}/logo-claro-sin-fondo.png`,
            "image": `${SITE_URL}/og-default.jpg`,
            "description": "Inmobiliaria en Paraná, Entre Ríos: venta, alquiler, tasación y administración de propiedades.",
            "telephone": "+5493434160058",
            "email": "bottazzinegociosinmobiliarios@gmail.com",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Av. Churruarín 77",
                "addressLocality": "Paraná",
                "addressRegion": "Entre Ríos",
                "addressCountry": "AR"
            },
            "areaServed": [
                { "@type": "City", "name": "Paraná" },
                { "@type": "City", "name": "Oro Verde" },
                { "@type": "City", "name": "Piedras Blancas" }
            ],
            "sameAs": [
                "https://www.instagram.com/bottazzi.inmobiliaria/",
                "https://www.facebook.com/profile.php?id=61587856713778"
            ]
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            "url": `${SITE_URL}/`,
            "name": "Inmobiliaria Bottazzi",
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
