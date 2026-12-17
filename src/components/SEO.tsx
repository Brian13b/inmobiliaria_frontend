import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    image?: string;
    url?: string;
}

const SITE_NAME = "Inmobiliaria Bottazzi";
const DEFAULT_IMAGE = "https://www.inmobiliariabottazzi.com.ar/og-default.jpg";

export const SEO = ({
    title,
    description,
    image = DEFAULT_IMAGE,
    url = window.location.href
}: SEOProps) => {

    // Los metadatos base de index.html (para rastreadores sin JS) se quitan al montar
    // para que no queden duplicados con los de la página.
    useEffect(() => {
        document.querySelectorAll('[data-seo-default]').forEach((el) => el.remove());
    }, []);

    // Si el título ya incluye la marca, no se vuelve a agregar.
    const fullTitle = title.toLowerCase().includes('bottazzi') ? title : `${title} | ${SITE_NAME}`;

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />

            {/* Open Graph / Facebook / WhatsApp */}
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="es_AR" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={url} />
            <meta property="og:site_name" content={SITE_NAME} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
};
