import { createContext, useContext } from 'react';

// Propiedad que se está mirando, para que el botón flotante de WhatsApp pueda
// armar un mensaje con el título y el enlace de esa propiedad.
export interface ConsultaPropiedad {
    path: string;   // ruta del router donde se registró (para no usarla en otras páginas)
    titulo: string;
    url: string;    // enlace público canónico de la propiedad
}

interface ConsultaContextValue {
    consulta: ConsultaPropiedad | null;
    setConsulta: (c: ConsultaPropiedad | null) => void;
}

export const ConsultaContext = createContext<ConsultaContextValue>({
    consulta: null,
    setConsulta: () => {},
});

export const useConsulta = () => useContext(ConsultaContext);
