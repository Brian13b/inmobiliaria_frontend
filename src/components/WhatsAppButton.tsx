import { useLocation, Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { MessageSquare } from 'lucide-react';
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
  const href = whatsappUrl(mensajePara(pathname, consulta));
  const enFicha = pathname.startsWith('/propiedades/');
  const enContacto = pathname.startsWith('/contacto');

  const irAlFormulario = () => document.getElementById('consulta')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <>
      {/* Escritorio y tablet: botón flotante */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all hover:scale-110 items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>

      {/* Celular: barra inferior fija (no tapa el contenido: el pie de página deja el espacio) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-50 flex gap-2 bg-white/95 backdrop-blur border-t border-brand-light/40 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-lg text-sm uppercase tracking-widest active:bg-[#128C7E]"
        >
          <FaWhatsapp className="w-5 h-5" /> WhatsApp
        </a>
        {!enContacto && (enFicha
          ? <button type="button" onClick={irAlFormulario} className="flex-1 flex items-center justify-center gap-2 bg-brand-dark text-white font-bold py-3 rounded-lg text-sm uppercase tracking-widest"><MessageSquare className="w-5 h-5" /> Consultar</button>
          : <Link to="/contacto" className="flex-1 flex items-center justify-center gap-2 bg-brand-dark text-white font-bold py-3 rounded-lg text-sm uppercase tracking-widest"><MessageSquare className="w-5 h-5" /> Consultar</Link>)}
      </div>
    </>
  );
};
