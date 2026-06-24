/**
 * middleware/errorHandler.js
 * Middleware global para capturar y formatear errores de la aplicación
 */

/**
 * Maneja todos los errores que llegan desde las rutas y controladores
 * @param {Error} err - Objeto de error
 * @param {Request} req - Objeto de solicitud Express
 * @param {Response} res - Objeto de respuesta Express
 * @param {Function} next - Función para continuar al siguiente middleware
 */
export const errorHandler = (err, req, res, next) => {
  // Registrar el error en consola para depuración
  console.error(`❌ Error: ${err.message}`);
  console.error(err.stack);

  // Determinar el código de estado
  const statusCode = err.statusCode || err.status || 500;

  // Respuesta estructurada de error
  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Error interno del servidor',
      // Solo mostrar detalles en desarrollo
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
    timestamp: new Date().toISOString(),
  });
};
