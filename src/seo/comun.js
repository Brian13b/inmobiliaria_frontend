// Código SEO compartido entre la app (React) y el script de prerender (Node, scripts/prerender.mjs).
// Va en JavaScript puro, sin imports, para que Node lo pueda cargar tal cual.

export const SITE_URL = "https://www.inmobiliariabottazzi.com.ar";
export const NOMBRE_MARCA = "Inmobiliaria Bottazzi";
export const IMAGEN_POR_DEFECTO = `${SITE_URL}/og-default.jpg`;

const CLOUDINARY_UPLOAD = '/image/upload/';
export const esCloudinary = (url) => url.includes('res.cloudinary.com') && url.includes(CLOUDINARY_UPLOAD);

/** Agrega transformaciones de Cloudinary a la URL. Si no es de Cloudinary o ya las trae, la devuelve igual. */
export const optimizarCloudinary = (url, transformacion) => {
    if (!esCloudinary(url)) return url;
    const [antes, despues] = url.split(CLOUDINARY_UPLOAD);
    if (!/^v\d+\//.test(despues)) return url;
    return `${antes}${CLOUDINARY_UPLOAD}${transformacion}/${despues}`;
};

/** Imagen para vistas previas (WhatsApp, Facebook): 1200×630, JPG liviano. */
export const toOgImage = (url) => optimizarCloudinary(url, 'c_fill,g_auto,w_1200,h_630,f_jpg,q_auto');

/** URL canónica absoluta de una ruta (sin parámetros ni barra final). */
export const canonicalDe = (path) => {
    const limpia = path.split(/[?#]/)[0];
    const normalizada = limpia.length > 1 ? limpia.replace(/\/+$/, '') : limpia;
    return `${SITE_URL}${normalizada.startsWith('/') ? normalizada : `/${normalizada}`}`;
};

/** Lista srcset (anchos en px) con imágenes de Cloudinary optimizadas; undefined si la URL no es de Cloudinary. */
export const srcSetCloudinary = (url, anchos) => {
    if (!esCloudinary(url) || !/\/upload\/v\d+\//.test(url)) return undefined;
    return anchos.map((w) => `${optimizarCloudinary(url, `c_limit,f_auto,q_auto,w_${w}`)} ${w}w`).join(', ');
};
