/**
 * services/api.js
 * Instancia de Axios configurada con la URL base del backend
 * Todos los servicios del frontend usan este cliente HTTP
 */

import axios from 'axios';

// URL base de la API (usa proxy de Vite en desarrollo)
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Crear instancia configurada de Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Interceptores ─────────────────────────────────────────────────────────────

// Interceptor de peticiones: para agregar token de auth si fuera necesario
api.interceptors.request.use(
  (config) => {
    // Aquí se podría agregar: config.headers.Authorization = `Bearer ${token}`
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de respuestas: manejo centralizado de errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Extraer mensaje de error del backend si existe
    const message =
      error.response?.data?.error?.message ||
      error.response?.data?.message ||
      error.message ||
      'Error de conexión con el servidor';

    return Promise.reject(new Error(message));
  }
);

export default api;
