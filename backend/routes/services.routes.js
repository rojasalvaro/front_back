/**
 * routes/services.routes.js
 * Define las rutas del módulo de servicios
 */

import { Router } from 'express';
import { param } from 'express-validator';
import { listServices, getService } from '../controllers/servicesController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

// GET /api/services - Obtener todos los servicios
router.get('/', listServices);

// GET /api/services/:id - Obtener un servicio específico
router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo')],
  validate,
  getService
);

export default router;
