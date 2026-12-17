export const TIPO_LABELS: string[];
export function tipoLabel(tipo: number): string;
export function rutaPropiedad(slug: string): string;
export interface SeoPropiedadEntrada {
    tipo: number; estadoOperacion: string; barrio?: string; ciudad?: string; dormitorios: number;
    superficieTotal: number; ambientes: number; precio: number; moneda: string; direccion?: string;
    imagenes?: { url: string }[];
}
export function seoDePropiedad(p: SeoPropiedadEntrada): { title: string; description: string; image: string | undefined };
