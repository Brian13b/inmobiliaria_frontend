import { useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface CampoUbicacionProps {
    value: string;
    onChange: (valor: string) => void;
    opciones: string[];
    placeholder?: string;
    ariaLabel: string;
    /** Clases del <input> (para que se vea igual al selector de Tipo de cada pantalla). */
    claseInput: string;
    icono?: ReactNode;
    onEnter?: () => void;
}

/**
 * Campo de texto con lista desplegable de barrios, con el mismo aspecto que un selector:
 * se puede escribir libremente o elegir de la lista (que se filtra mientras se escribe).
 */
export const CampoUbicacion = ({ value, onChange, opciones, placeholder, ariaLabel, claseInput, icono, onEnter }: CampoUbicacionProps) => {
    const [abierto, setAbierto] = useState(false);
    const [activo, setActivo] = useState(-1);
    const idLista = useId();
    const contenedor = useRef<HTMLDivElement>(null);

    const visibles = useMemo(() => {
        const texto = value.trim().toLowerCase();
        // Si el texto es justo una de las opciones, se muestran todas para poder cambiar de zona
        if (!texto || opciones.some(o => o.toLowerCase() === texto)) return opciones;
        return opciones.filter(o => o.toLowerCase().includes(texto));
    }, [value, opciones]);

    const elegir = (opcion: string) => { onChange(opcion); setAbierto(false); setActivo(-1); };

    const alTeclear = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setAbierto(true); setActivo(i => Math.min(i + 1, visibles.length - 1)); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActivo(i => Math.max(i - 1, 0)); }
        else if (e.key === 'Escape') { setAbierto(false); }
        else if (e.key === 'Enter') {
            if (abierto && activo >= 0 && visibles[activo]) { e.preventDefault(); elegir(visibles[activo]); }
            else { setAbierto(false); onEnter?.(); }
        }
    };

    return (
        <div
            className="relative"
            ref={contenedor}
            onBlur={(e) => { if (!contenedor.current?.contains(e.relatedTarget as Node)) setAbierto(false); }}
        >
            {icono}
            <input
                type="text"
                role="combobox"
                aria-expanded={abierto}
                aria-controls={idLista}
                aria-autocomplete="list"
                aria-label={ariaLabel}
                autoComplete="off"
                placeholder={placeholder}
                value={value}
                onChange={(e) => { onChange(e.target.value); setAbierto(true); setActivo(-1); }}
                onFocus={() => setAbierto(true)}
                onClick={() => setAbierto(true)}
                onKeyDown={alTeclear}
                className={`${claseInput} pr-9`}
            />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted w-4 h-4 pointer-events-none" aria-hidden="true" />
            {abierto && visibles.length > 0 && (
                <ul id={idLista} role="listbox" className="absolute z-50 left-0 right-0 mt-1 max-h-60 overflow-auto bg-white border border-brand-light/60 rounded-lg shadow-xl py-1">
                    {visibles.map((o, i) => (
                        <li
                            key={o}
                            role="option"
                            aria-selected={i === activo}
                            onMouseDown={(e) => { e.preventDefault(); elegir(o); }}
                            onMouseEnter={() => setActivo(i)}
                            className={`px-3 py-2 text-sm cursor-pointer text-brand-dark ${i === activo ? 'bg-brand-primary text-white' : 'hover:bg-gray-50'}`}
                        >
                            {o}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
