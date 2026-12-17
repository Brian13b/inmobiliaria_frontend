import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { TELEFONO_VISIBLE, telUrl } from '../config/negocio';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = (path: string) => `
    hover:text-brand-primary transition font-body font-bold uppercase tracking-widest text-xs
    ${location.pathname === path 
      ? 'text-brand-primary' 
      : isScrolled ? 'text-brand-dark' : 'text-white drop-shadow-md'}
  `;

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
        ? 'bg-white/50 backdrop-blur shadow-md py-2' 
        : 'bg-black/50 backdrop-blur-sm py-2'
      }`}>
        <div className="container mx-auto px-8 md:px-16 flex justify-between items-center">
          
          {/* Logo Dinámico: Cambia según el scroll */}
          <Link to="/" className="flex items-center">
            <img 
              src={isScrolled ? "/logo-claro-sin-fondo.png" : "/logo-oscuro-sin-fondo.png"} 
              alt="Inmobiliaria Bottazzi"
              width={256}
              height={256}
              className="h-12 md:h-16 w-auto object-contain transition-all duration-300"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex gap-10 items-center">
            <Link to="/" className={linkClass('/')}>Inicio</Link>
            <Link to="/ventas" className={linkClass('/ventas')}>Ventas</Link>
            <Link to="/alquileres" className={linkClass('/alquileres')}>Alquileres</Link>
            <Link to="/tasaciones" className={linkClass('/tasaciones')}>Tasaciones</Link>
            <Link to="/contacto" className={linkClass('/contacto')}>Contacto</Link>
            <a href={telUrl} className={`${linkClass('')} flex items-center gap-2 normal-case tracking-wide text-sm`} aria-label={`Llamar al ${TELEFONO_VISIBLE}`}>
              <Phone className="w-4 h-4" aria-hidden="true" /> {TELEFONO_VISIBLE}
            </a>
          </div>

          <button className={`${isScrolled ? 'text-brand-primary' : 'text-white'} md:hidden`} onClick={() => setIsOpen(true)} aria-label="Abrir menú" aria-expanded={isOpen} aria-controls="menu-movil">
            <Menu className="w-8 h-8" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Menu Mobile */}
      <div id="menu-movil" inert={!isOpen} className={`fixed inset-0 bg-brand-dark z-60 transform transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex justify-between items-center border-b border-white/10">
            <img 
              src="/logo-oscuro-sin-fondo.png" 
              alt="Inmobiliaria Bottazzi"
              width={256}
              height={256}
              className="h-10 w-auto"
            />
            <button onClick={() => setIsOpen(false)} className="text-white" aria-label="Cerrar menú">
                <X className="w-8 h-8" aria-hidden="true" />
            </button>
        </div>
        <div className="p-12 flex flex-col gap-8 text-center">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-3xl font-display text-white">Inicio</Link>
            <Link to="/ventas" onClick={() => setIsOpen(false)} className="text-3xl font-display text-white">Ventas</Link>
            <Link to="/alquileres" onClick={() => setIsOpen(false)} className="text-3xl font-display text-white">Alquileres</Link>
            <Link to="/tasaciones" onClick={() => setIsOpen(false)} className="text-3xl font-display text-white">Tasaciones</Link>
            <Link to="/contacto" onClick={() => setIsOpen(false)} className="text-3xl font-display text-white">Contacto</Link>
        </div>
      </div>
    </>
  );
};