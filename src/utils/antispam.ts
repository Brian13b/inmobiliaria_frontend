import type { FormEvent } from 'react';

export const NOMBRE_CAMPO_TRAMPA = 'sitio_web';

/** true si el campo señuelo (honeypot) fue completado: es un bot y el formulario no debe enviarse. */
export const esSpam = (e: FormEvent<HTMLFormElement>): boolean => {
    const campo = e.currentTarget.elements.namedItem(NOMBRE_CAMPO_TRAMPA) as HTMLInputElement | null;
    return !!campo && campo.value.trim() !== '';
};
