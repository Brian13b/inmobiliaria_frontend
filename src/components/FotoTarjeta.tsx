import type { Propiedad } from '../types/propiedad';
import { optimizarCloudinary, srcSetCloudinary } from '../seo/comun.js';

interface FotoTarjetaProps {
    propiedad: Pick<Propiedad, 'titulo' | 'imagenes' | 'imagenDestacada'>;
    /** Ancho aproximado que ocupa la foto en pantalla, para que el navegador elija el tamaño justo. */
    sizes: string;
    /** true solo para la primera tarjeta visible: se carga de inmediato y con prioridad. */
    prioridad?: boolean;
}

/** Foto de una tarjeta: solo la primera imagen, en tamaño liviano (Cloudinary f_auto,q_auto). */
export const FotoTarjeta = ({ propiedad, sizes, prioridad = false }: FotoTarjetaProps) => {
    const url = propiedad.imagenes?.[0]?.url || propiedad.imagenDestacada;
    const clases = "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700";

    if (!url) return <img src="/sin-foto.svg" alt={propiedad.titulo} width={600} height={400} className={clases} loading="lazy" />;

    return (
        <img
            src={optimizarCloudinary(url, 'c_limit,f_auto,q_auto,w_600')}
            srcSet={srcSetCloudinary(url, [400, 600, 900])}
            sizes={sizes}
            alt={propiedad.titulo}
            width={600}
            height={400}
            className={clases}
            loading={prioridad ? 'eager' : 'lazy'}
            fetchPriority={prioridad ? 'high' : 'auto'}
            decoding="async"
        />
    );
};
