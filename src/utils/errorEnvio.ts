import axios from 'axios';

/** Explica en palabras claras por qué falló un envío, para que el visitante sepa qué hacer. */
export const detalleErrorEnvio = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        if (!error.response) return 'No pudimos conectarnos. Revisá tu conexión a internet y probá de nuevo.';
        if (error.response.status === 429) return 'Enviaste varias consultas seguidas. Esperá unos minutos y probá de nuevo.';
        if (error.response.status >= 400 && error.response.status < 500) return 'Revisá que los datos estén completos y sean correctos, y probá de nuevo.';
    }
    return 'Tuvimos un problema de nuestro lado y tu consulta no se guardó.';
};
