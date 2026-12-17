export const SITE_URL: string;
export const NOMBRE_MARCA: string;
export const IMAGEN_POR_DEFECTO: string;
export function esCloudinary(url: string): boolean;
export function optimizarCloudinary(url: string, transformacion: string): string;
export function toOgImage(url: string): string;
export function canonicalDe(path: string): string;
export function srcSetCloudinary(url: string, anchos: number[]): string | undefined;
