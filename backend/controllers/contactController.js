/**
 * controllers/contactController.js
 * Controlador para las rutas del formulario de contacto
 * Conecta las rutas con la lógica de negocio del servicio
 */

import { saveContactMessage, getAllMessages } from '../services/contactService.js';

/**
 * POST /api/contact
 * Recibe y guarda un mensaje del formulario de contacto
 */
export const sendContactMessage = async (req, res, next) => {
  try {
    const { nombre, email, mensaje } = req.body;

    // Guardar mensaje usando el servicio
    const savedMessage = await saveContactMessage({ nombre, email, mensaje });

    res.status(201).json({
      success: true,
      message: '¡Mensaje recibido! Te contactaremos pronto.',
      data: {
        id: savedMessage.id,
        nombre: savedMessage.nombre,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (error) {
    // Pasar el error al middleware de manejo de errores
    next(error);
  }
};

/**
 * GET /api/contact
 * Obtiene todos los mensajes de contacto (solo para administradores)
 */
export const getContactMessages = async (req, res, next) => {
  try {
    const messages = await getAllMessages();

    res.status(200).json({
      success: true,
      total: messages.length,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};
