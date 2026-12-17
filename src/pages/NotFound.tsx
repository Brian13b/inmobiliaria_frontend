import { Link } from 'react-router-dom';
import { PaginaMensaje, botonPrimario } from '../components/PaginaMensaje';

export const NotFoundPage = () => (
    <PaginaMensaje
        seoTitle="Página no encontrada | Inmobiliaria Bottazzi"
        codigo="Error 404"
        titulo="Esta página no existe"
        mensaje="El enlace puede estar mal escrito o la página ya no está disponible. Mirá nuestras propiedades o volvé al inicio."
    >
        <Link to="/" className={botonPrimario}>Ir al inicio</Link>
    </PaginaMensaje>
);
