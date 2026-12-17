import axios from 'axios';
import type { PropiedadListado } from '../types/propiedad';

// En producción la variable es obligatoria: sin ella el sitio no tendría a quién pedirle los datos.
if (import.meta.env.PROD && !import.meta.env.VITE_API_URL) {
    throw new Error("Falta la variable VITE_API_URL en el build de producción.");
}
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:7177/api";

export const api = axios.create({
    baseURL: API_URL
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const getPropiedades = async () => {
    const response = await api.get('/Propiedades');
    return response.data;
};

export const getPropiedadById = async (idOrSlug: string | number) => {
    const response = await api.get(`/Propiedades/${idOrSlug}`);
    return response.data;
};

export const getActivas = async () => {
    const response = await api.get('/Propiedades/activas');
    return response.data;
};

/** Listado liviano para Home, Ventas y Alquileres. Si el servidor todavía no lo tiene, usa /activas. */
export const getListado = async (): Promise<PropiedadListado[]> => {
    try {
        const response = await api.get('/Propiedades/listado');
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) return getActivas();
        throw error;
    }
};

export const createPropiedad = async (data: any) => {
    const response = await api.post('/Propiedades', data);
    return response.data;
};

export const updatePropiedad = async (id: number, data: any) => {
    const response = await api.put(`/Propiedades/${id}`, data);
    return response.data;
};

export const deletePropiedad = async (id: number) => {
    await api.delete(`/Propiedades/${id}`);
};

export const uploadImagen = async (id: number, file: File) => {
    const formData = new FormData();
    formData.append('archivo', file);
    const response = await api.post(`/Propiedades/${id}/imagenes`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const uploadImagenHero = async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await api.post('/Configuracion/UploadImage', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data; 
};

export const deleteImagen = async (propiedadId: number, imagenId: number) => {
    await api.delete(`/Propiedades/${propiedadId}/imagenes/${imagenId}`);
};

export const enviarMensaje = async (data: any) => {
    await api.post('/Mensajes', data);
};

export const getMensajes = async () => {
    const response = await api.get('/Mensajes');
    return response.data;
};

export const deleteMensaje = async (id: number) => {
    await api.delete(`/Mensajes/${id}`);
};

export const updateImagenesOrden = async (propiedadId: number, idsOrdenados: number[]) => {
    const response = await api.put(`/Propiedades/${propiedadId}/imagenes/orden`, idsOrdenados);
    return response.data;
};