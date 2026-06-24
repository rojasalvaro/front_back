/**
 * controllers/servicesController.js
 * Controlador para las rutas de servicios
 */

import { getAllServices, getServiceById } from '../services/servicesService.js';

/**
 * GET /api/services
 * Devuelve la lista completa de servicios disponibles
 */
export const listServices = async (req, res, next) => {
  try {
    const services = await getAllServices();

    res.status(200).json({
      success: true,
      total: services.length,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/services/:id
 * Devuelve un servicio específico por su ID
 */
export const getService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await getServiceById(id);

    if (!service) {
      // Crear un error con código de estado personalizado
      const error = new Error(`Servicio con ID ${id} no encontrado`);
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};
