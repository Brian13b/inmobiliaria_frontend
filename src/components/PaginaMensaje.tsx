import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from './SEO';

// Clases de botones compartidas por las páginas de estado (404, propiedad no disponible, error)
export const botonPrimario = "bg-brand-dark text-white font-bold px-8 py-4 rounded-lg hover:bg-brand-primary transition tracking-widest text-sm uppercase";
export const botonSecundario = "border border-brand-primary text-brand-primary font-bold px-8 py-4 rounded-lg hover:bg-brand-primary hover:text-white transition tracking-widest text-sm uppercase";

interface PaginaMensajeProps {
    seoTitle: string;
    codigo: string;
    titulo: string;
    mensaje: string;
    children?: ReactNode;
}

/** Página de estado (no encontrada / error). No se indexa y siempre ofrece salidas a los listados. */
export const PaginaMensaje = ({ seoTitle, codigo, titulo, mensaje, children }: PaginaMensajeProps) => (
    <div className="min-h-screen bg-white pt-32 pb-20 font-body">
        <SEO title={seoTitle} description={mensaje} noindex />
        <div className="container mx-auto px-8 md:px-16 lg:px-32 text-center max-w-3xl">
            <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-sm">{codigo}</span>
            <h1 className="font-display text-4xl md:text-6xl text-brand-dark mt-4 mb-6">{titulo}</h1>
            <p className="text-brand-muted text-lg mb-10 leading-relaxed">{mensaje}</p>
            <div className="flex flex-wrap gap-4 justify-center">
                {children}
                <Link to="/ventas" className={children ? botonSecundario : botonPrimario}>Ver propiedades en venta</Link>
                <Link to="/alquileres" className={botonSecundario}>Ver alquileres</Link>
            </div>
        </div>
    </div>
);
