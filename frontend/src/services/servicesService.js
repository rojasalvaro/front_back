/**
 * services/servicesService.js
 * Funciones para comunicarse con el endpoint de servicios del backend
 */

import api from './api';

/**
 * Obtiene todos los servicios desde el backend
 * @returns {Array} Lista de servicios
 */
export const fetchServices = async () => {
  const response = await api.get('/services');
  return response.data;
};

/**
 * Obtiene un servicio específico por ID
 * @param {number} id - ID del servicio
 * @returns {Object} Datos del servicio
 */
export const fetchServiceById = async (id) => {
  const response = await api.get(`/services/${id}`);
  return response.data;
};
