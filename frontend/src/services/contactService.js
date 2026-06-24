/**
 * services/contactService.js
 * Funciones para comunicarse con el endpoint de contacto del backend
 */

import api from './api';

/**
 * Envía el formulario de contacto al backend
 * @param {Object} formData - { nombre, email, mensaje }
 * @returns {Object} Respuesta del servidor
 */
export const sendContactForm = async (formData) => {
  const response = await api.post('/contact', formData);
  return response.data;
};

/**
 * Obtiene todos los mensajes de contacto
 * @returns {Array} Lista de mensajes
 */
export const fetchContactMessages = async () => {
  const response = await api.get('/contact');
  return response.data;
};
