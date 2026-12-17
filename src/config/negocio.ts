// Datos del negocio en un solo lugar. Nombre canónico de la marca: "Inmobiliaria Bottazzi".

export const SITE_URL = "https://www.inmobiliariabottazzi.com.ar";
export const NOMBRE_MARCA = "Inmobiliaria Bottazzi";

// WhatsApp: formato internacional sin "+" ni espacios (el que pide wa.me)
export const WHATSAPP_NUMERO = "5493434160058";

export const whatsappUrl = (mensaje?: string): string =>
    `https://wa.me/${WHATSAPP_NUMERO}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;
