import type { FormEvent } from 'react';

const NOMBRE_CAMPO = 'sitio_web';

/**
 * Campo señuelo anti-spam (honeypot): invisible para las personas, pero los bots que
 * completan todos los campos lo llenan. Va dentro de cada formulario público.
 */
export const CampoTrampa = () => (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
            No completar este campo
            <input type="text" name={NOMBRE_CAMPO} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
    </div>
);

/** true si el campo señuelo fue completado (es un bot): el formulario no debe enviarse. */
export const esSpam = (e: FormEvent<HTMLFormElement>): boolean => {
    const campo = e.currentTarget.elements.namedItem(NOMBRE_CAMPO) as HTMLInputElement | null;
    return !!campo && campo.value.trim() !== '';
};
