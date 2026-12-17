import { Link } from 'react-router-dom';
import { DIRECCION_COMPLETA, TELEFONO_VISIBLE, EMAIL, telUrl, mailtoUrl, INSTAGRAM_URL, FACEBOOK_URL, HORARIOS } from '../config/negocio';
import { Instagram, Facebook, Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-primary pt-20 pb-10 text-brand-light font-body">
      <div className="container mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-16">
        <div className="flex flex-col items-center md:items-start">
          <h2 className="font-display text-2xl mb-6 text-white border-b border-brand-light/20 pb-2 w-full text-center md:text-left">Contacto</h2>
          <div className="flex flex-col gap-4 text-[14px] items-center md:items-start opacity-90 tracking-widest">
            <p className="gap-3">
              En <strong>Inmobiliaria Bottazzi</strong> nos especializamos en propiedades de Paraná y alrededores. Venta, alquiler y administración de propiedades con atención personalizada y conocimiento profundo del mercado local.
            </p>
            <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-brand-light" /> {DIRECCION_COMPLETA}</p>
            <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-brand-light" /> <a href={telUrl} className="hover:text-white transition">{TELEFONO_VISIBLE}</a></p>
            <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-brand-light" /> <a href={mailtoUrl} className="hover:text-white transition break-all">{EMAIL}</a></p>
            {HORARIOS.length > 0 && (
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-light mt-1" />
                <ul>{HORARIOS.map(h => <li key={h.dias}>{h.dias}: {h.horas}</li>)}</ul>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h2 className="font-display text-2xl mb-6 text-white border-b border-brand-light/20 pb-2 w-full text-center">Navegación</h2>
          <ul className="flex flex-col gap-3 text-sm font-bold tracking-widest uppercase items-center">
            <li><Link to="/" className="hover:text-white transition">Inicio</Link></li>
            <li><Link to="/ventas" className="hover:text-white transition">Ventas</Link></li>
            <li><Link to="/alquileres" className="hover:text-white transition">Alquileres</Link></li>
            <li><Link to="/tasaciones" className="hover:text-white transition">Tasaciones</Link></li>
            <li><Link to="/contacto" className="hover:text-white transition">Contacto</Link></li>
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <h2 className="font-display text-2xl mb-6 text-white border-b border-brand-light/20 pb-2 w-full text-center md:text-right">Redes</h2>
          <div className="flex gap-4 mb-6">
            <a href={INSTAGRAM_URL} aria-label="Instagram de Inmobiliaria Bottazzi" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-brand-light hover:text-brand-primary transition shadow-xl">
                <Instagram className="w-5 h-5" />
            </a>
            <a href={FACEBOOK_URL} aria-label="Facebook de Inmobiliaria Bottazzi" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-brand-light hover:text-brand-primary transition shadow-xl">
                <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-light/10 pt-8 text-center text-sm tracking-[0.2em] uppercase font-bold text-brand-light/50">
        © 2026 Inmobiliaria Bottazzi - Paraná, Entre Ríos. Todos los derechos reservados. | Realizado por 
        <a href="https://www.gbsolucionesdigitales.com.ar" target="_blank" rel="noopener noreferrer" className="ml-1 text-brand-light hover:text-white underline underline-offset-4">GB Soluciones Digitales</a>
      </div>
    </footer>
  );
};