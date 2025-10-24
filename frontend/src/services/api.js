// src/services/api.js
import axios from "axios";

// Base URL del backend. Prioriza la variable de entorno Vite VITE_API_URL si existe.
// Ejemplo en el proyecto frontend: crear un archivo .env con VITE_API_URL=http://localhost:3010/api
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Clientes axios por recurso
const productosClient = axios.create({ baseURL: `${BASE_URL}/productos` });
const rutasClient = axios.create({ baseURL: `${BASE_URL}/rutas` });
const facturasClient = axios.create({ baseURL: `${BASE_URL}/facturas` });
const reportesClient = axios.create({ baseURL: `${BASE_URL}/reportes` });

// Wrappers con métodos usados por la app (getAll, create, getRutas, etc.)
export const productosAPI = {
  getAll: () => productosClient.get('/'),
  get: (id) => productosClient.get(`/${id}`),
  create: (payload) => productosClient.post('/', payload),
  update: (id, payload) => productosClient.put(`/${id}`, payload),
  remove: (id) => productosClient.delete(`/${id}`)
};

export const rutasAPI = {
  getAll: () => rutasClient.get('/'),
  get: (id) => rutasClient.get(`/${id}`),
  create: (payload) => rutasClient.post('/', payload)
};

export const facturasAPI = {
  getAll: () => facturasClient.get('/'),
  create: (payload) => facturasClient.post('/', payload)
};

export const reportesAPI = {
  // obtiene reporte de rutas: fecha_inicio y fecha_fin como query params
  getRutas: (fechaInicio, fechaFin) => reportesClient.get(`/rutas?fecha_inicio=${fechaInicio}&fecha_fin=${fechaFin}`)
};
