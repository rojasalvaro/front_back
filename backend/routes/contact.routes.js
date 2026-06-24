/**
 * routes/contact.routes.js
 * Define las rutas del módulo de contacto con validaciones
 */

import { Router } from 'express';
import { body } from 'express-validator';
import { sendContactMessage, getContactMessages } from '../controllers/contactController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

// Reglas de validación para el formulario de contacto
const contactValidationRules = [
  body('nombre')
    .trim()
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 2, max: 50 }).withMessage('El nombre debe tener entre 2 y 50 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).withMessage('El nombre solo puede contener letras'),

  body('email')
    .trim()
    .notEmpty().withMessage('El email es obligatorio')
    .isEmail().withMessage('Ingresa un email válido')
    .normalizeEmail(),

  body('mensaje')
    .trim()
    .notEmpty().withMessage('El mensaje es obligatorio')
    .isLength({ min: 10, max: 1000 }).withMessage('El mensaje debe tener entre 10 y 1000 caracteres'),
];

// POST /api/contact - Enviar mensaje de contacto
router.post('/', contactValidationRules, validate, sendContactMessage);

// GET /api/contact - Listar mensajes (solo desarrollo/admin)
router.get('/', getContactMessages);

export default router;
