// Datos del negocio en un solo lugar (nombre, dirección, teléfono, email, horarios y redes).
// Deben coincidir exactamente con la ficha de Google Business Profile.
// Nombre canónico de la marca: "Inmobiliaria Bottazzi".

export { SITE_URL, NOMBRE_MARCA } from '../seo/comun.js';

export const DIRECCION = "Av. Churruarín 77";
export const CIUDAD = "Paraná";
export const PROVINCIA = "Entre Ríos";
export const DIRECCION_COMPLETA = `${DIRECCION}, ${CIUDAD}, ${PROVINCIA}`;

export const EMAIL = "bottazzinegociosinmobiliarios@gmail.com";

// Teléfono / WhatsApp: formato internacional sin "+" ni espacios (el que pide wa.me)
export const WHATSAPP_NUMERO = "5493434160058";
export const TELEFONO_VISIBLE = "+54 9 343 416-0058";
export const TELEFONO_TEL = `+${WHATSAPP_NUMERO}`; // para tel: y para schema.org

// PENDIENTE (dato del negocio): plazo real de respuesta, por ejemplo "dentro de las 24 horas hábiles".
// Mientras esté vacío, los mensajes de confirmación no prometen ningún plazo.
export const PLAZO_RESPUESTA = "";

export const telUrl = `tel:${TELEFONO_TEL}`;
export const mailtoUrl = `mailto:${EMAIL}`;

export const whatsappUrl = (mensaje?: string): string =>
    `https://wa.me/${WHATSAPP_NUMERO}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;

// Redes sociales (URLs limpias, sin parámetros). Se usan en el pie y en sameAs del JSON-LD.
export const INSTAGRAM_URL = "https://www.instagram.com/bottazzi.inmobiliaria/";
// PENDIENTE: cuando la página de Facebook tenga nombre de usuario, reemplazar por la URL limpia
// (por ejemplo https://www.facebook.com/inmobiliariabottazzi). Hoy solo se conoce la URL con id.
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61587856713778";

// Horarios de atención. PENDIENTE: confirmar con el dueño y completar, por ejemplo:
//   { dias: "Lunes a viernes", horas: "9:00 a 13:00 y 17:00 a 20:00" }
// Mientras la lista esté vacía, no se muestra ningún horario (no se inventan datos).
export interface HorarioAtencion { dias: string; horas: string }
export const HORARIOS: HorarioAtencion[] = [];
