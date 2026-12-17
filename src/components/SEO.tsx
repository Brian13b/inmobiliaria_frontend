import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    image?: string;
    /** Ruta canónica de la página (sin dominio ni parámetros). Por defecto, la ruta actual. */
    path?: string;
}

const SITE_URL = "https://www.inmobiliariabottazzi.com.ar";
const SITE_NAME = "Inmobiliaria Bottazzi";
const DEFAULT_IMAGE = `${SITE_URL}/og-default.jpg`;

// Las fotos de Cloudinary se piden recortadas a 1200×630 en JPG liviano para las vistas previas
// (WhatsApp, Facebook, etc.). Si la URL ya tiene transformaciones o no es de Cloudinary, se deja igual.
const CLOUDINARY_UPLOAD = '/image/upload/';
const esCloudinary = (url: string) => url.includes('res.cloudinary.com') && url.includes(CLOUDINARY_UPLOAD);

const toOgImage = (url: string): string => {
    if (!esCloudinary(url)) return url;
    const [base, resto] = url.split(CLOUDINARY_UPLOAD);
    if (!/^v\d+\//.test(resto)) return url; // ya trae transformaciones
    return `${base}${CLOUDINARY_UPLOAD}c_fill,g_auto,w_1200,h_630,f_jpg,q_auto/${resto}`;
};

const canonicalDe = (path: string): string => {
    const limpia = path.split(/[?#]/)[0];
    const normalizada = limpia.length > 1 ? limpia.replace(/\/+$/, '') : limpia;
    return `${SITE_URL}${normalizada.startsWith('/') ? normalizada : `/${normalizada}`}`;
};

export const SEO = ({
    title,
    description,
    image = DEFAULT_IMAGE,
    path = window.location.pathname
}: SEOProps) => {

    // Los metadatos base de index.html (para rastreadores sin JS) se quitan al montar
    // para que no queden duplicados con los de la página.
    useEffect(() => {
        document.querySelectorAll('[data-seo-default]').forEach((el) => el.remove());
    }, []);

    // Si el título ya incluye la marca, no se vuelve a agregar.
    const fullTitle = title.toLowerCase().includes('bottazzi') ? title : `${title} | ${SITE_NAME}`;
    const canonical = canonicalDe(path);
    const ogImage = toOgImage(image);
    const conMedidas = ogImage === DEFAULT_IMAGE || esCloudinary(ogImage);

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={canonical} />

            {/* Open Graph / Facebook / WhatsApp */}
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="es_AR" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />
            {conMedidas && <meta property="og:image:width" content="1200" />}
            {conMedidas && <meta property="og:image:height" content="630" />}
            <meta property="og:url" content={canonical} />
            <meta property="og:site_name" content={SITE_NAME} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
        </Helmet>
    );
};
