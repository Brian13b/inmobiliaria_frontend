import { useState, type ReactNode } from 'react';
import { ConsultaContext, type ConsultaPropiedad } from './consulta';

export const ConsultaProvider = ({ children }: { children: ReactNode }) => {
    const [consulta, setConsulta] = useState<ConsultaPropiedad | null>(null);
    return (
        <ConsultaContext.Provider value={{ consulta, setConsulta }}>
            {children}
        </ConsultaContext.Provider>
    );
};
