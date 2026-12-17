import { AlertTriangle } from 'lucide-react';

/** Aviso de que la API falló (distinto de "sin resultados"), con botón para volver a intentar. */
export const ErrorReintento = ({ mensaje, onReintentar }: { mensaje: string; onReintentar: () => void }) => (
    <div role="alert" className="text-center py-20 bg-white rounded-3xl border border-dashed border-amber-300">
        <AlertTriangle className="w-10 h-10 text-amber-600 mx-auto mb-4" />
        <p className="text-brand-dark font-body text-xl mb-6">{mensaje}</p>
        <button
            type="button"
            onClick={onReintentar}
            className="bg-brand-dark text-white font-bold px-8 py-3 rounded-lg hover:bg-brand-primary transition tracking-widest text-sm uppercase"
        >
            Reintentar
        </button>
    </div>
);
