/**
 * middleware/notFoundHandler.js
 * Middleware para manejar rutas no encontradas (404)
 */

/**
 * Responde con 404 cuando ninguna ruta coincide con la petición
 */
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
    },
    timestamp: new Date().toISOString(),
  });
};
