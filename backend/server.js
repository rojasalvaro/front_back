/**
 * server.js - Punto de entrada principal del servidor Express
 * Configura middleware, rutas y arranca el servidor
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import contactRoutes from './routes/contact.routes.js';
import servicesRoutes from './routes/services.routes.js';
import { getDb } from './db/database.js';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware Global ────────────────────────────────────────────────────────

// Habilitar CORS para el frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Parsear JSON en el body de las peticiones
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Rutas de la API ──────────────────────────────────────────────────────────

// Ruta de salud del servidor
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando correctamente', timestamp: new Date() });
});

// Rutas de contacto
app.use('/api/contact', contactRoutes);

// Rutas de servicios
app.use('/api/services', servicesRoutes);

// ─── Manejo de Errores ────────────────────────────────────────────────────────

// Ruta no encontrada (404)
app.use(notFoundHandler);

// Manejo global de errores
app.use(errorHandler);

// ─── Inicializar BD y Arrancar el Servidor ─────────────────────────────────────

const startServer = async () => {
  try {
    // Inicializar base de datos primero
    await getDb();

    app.listen(PORT, () => {
      console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📡 API disponible en http://localhost:${PORT}/api`);
      console.log(`🌱 Entorno: ${process.env.NODE_ENV || 'development'}\n`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();
