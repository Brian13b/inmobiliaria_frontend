import { NOMBRE_CAMPO_TRAMPA } from '../utils/antispam';

/**
 * Campo señuelo anti-spam (honeypot): invisible para las personas, pero los bots que
 * completan todos los campos lo llenan. Va dentro de cada formulario público.
 */
export const CampoTrampa = () => (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
            No completar este campo
            <input type="text" name={NOMBRE_CAMPO_TRAMPA} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
    </div>
);
