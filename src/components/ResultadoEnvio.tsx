import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { PLAZO_RESPUESTA } from '../config/negocio';

export interface ResultadoEnvioData {
    ok: boolean;
    whatsappUrl: string;
    /** Motivo del fallo, en lenguaje simple (solo cuando ok es false). */
    detalle?: string;
}

/**
 * Se muestra después de enviar un formulario. El enlace a WhatsApp es un clic del visitante
 * (no un window.open tras un await), así no lo bloquean Safari ni los navegadores de iPhone.
 * Si el guardado falla, ofrece WhatsApp como alternativa para no perder la consulta.
 */
export const ResultadoEnvio = ({ resultado }: { resultado: ResultadoEnvioData }) => (
    <div
        role="status"
        className={`rounded-xl border p-5 text-center space-y-3 ${resultado.ok ? 'border-green-200 bg-green-50' : 'border-amber-300 bg-amber-50'}`}
    >
        {resultado.ok
            ? <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto" />
            : <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto" />}
        {resultado.ok ? (
            <>
                <p className="text-brand-dark font-bold">¡Recibimos tu consulta!</p>
                <p className="text-brand-muted text-sm">
                    Nos vamos a comunicar con vos al teléfono que nos dejaste{PLAZO_RESPUESTA ? ` ${PLAZO_RESPUESTA}` : ''}.
                    Si querés una respuesta más rápida, escribinos por WhatsApp.
                </p>
            </>
        ) : (
            <>
                <p className="text-brand-dark font-bold">No pudimos enviar tu consulta</p>
                <p className="text-brand-muted text-sm">
                    {resultado.detalle ?? 'Tuvimos un problema y tu consulta no se guardó.'} Tus datos siguen en el formulario:
                    podés intentar de nuevo o enviarla directamente por WhatsApp.
                </p>
            </>
        )}
        <a
            href={resultado.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#128C7E] transition tracking-widest text-sm uppercase"
        >
            <FaWhatsapp className="w-5 h-5" /> Continuar en WhatsApp
        </a>
    </div>
);
