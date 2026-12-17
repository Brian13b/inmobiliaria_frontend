import { useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { useConsulta } from '../context/consulta';
import { NOMBRE_MARCA, whatsappUrl } from '../config/negocio';

// Mensaje según la página: así el equipo sabe de qué se trata cada consulta.
const mensajePara = (pathname: string, consulta: ReturnType<typeof useConsulta>['consulta']): string => {
  if (consulta && consulta.path === pathname) {
    return `Hola, quiero consultar por la propiedad "${consulta.titulo}": ${consulta.url}`;
  }
  if (pathname.startsWith('/ventas')) return 'Hola, quiero consultar por las propiedades en venta.';
  if (pathname.startsWith('/alquileres')) return 'Hola, quiero consultar por las propiedades en alquiler.';
  if (pathname.startsWith('/tasaciones')) return 'Hola, quiero solicitar la tasación de mi propiedad.';
  return `Hola, quiero consultar por una propiedad de ${NOMBRE_MARCA}.`;
};

export const WhatsAppButton = () => {
  const { pathname } = useLocation();
  const { consulta } = useConsulta();

  return (
    <a
      href={whatsappUrl(mensajePara(pathname, consulta))}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all hover:scale-110 flex items-center justify-center"
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp className="w-8 h-8" />
    </a>
  );
};
