/**
 * middleware/validate.js
 * Middleware para manejar errores de validación de express-validator
 */

import { validationResult } from 'express-validator';

/**
 * Extrae los errores de validación y los devuelve como respuesta 422
 * Si no hay errores, continúa al siguiente middleware
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      error: {
        message: 'Error de validación en los datos enviados',
        fields: errors.array().map((err) => ({
          field: err.path,
          message: err.msg,
        })),
      },
      timestamp: new Date().toISOString(),
    });
  }

  next();
};
