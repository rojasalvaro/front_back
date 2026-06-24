/**
 * services/contactService.js
 * Lógica de negocio para el módulo de contacto conectada a SQLite
 */

import { getDb } from '../db/database.js';

/**
 * Guarda un nuevo mensaje de contacto en la base de datos
 * @param {Object} data - Datos del formulario { nombre, email, mensaje }
 * @returns {Object} Mensaje guardado
 */
export const saveContactMessage = async (data) => {
  const db = await getDb();
  
  const nombre = data.nombre.trim();
  const email = data.email.trim().toLowerCase();
  const mensaje = data.mensaje.trim();

  // Insertar en la base de datos
  const result = await db.run(
    'INSERT INTO messages (nombre, email, mensaje) VALUES (?, ?, ?)',
    [nombre, email, mensaje]
  );

  console.log(`📧 Nuevo mensaje de contacto guardado en DB. ID: ${result.lastID}, Email: ${email}`);

  // Retornar el objeto creado simulando el formato anterior
  return {
    id: result.lastID,
    nombre,
    email,
    mensaje,
    leido: 0,
    createdAt: new Date().toISOString()
  };
};

/**
 * Obtiene todos los mensajes de contacto de la base de datos
 * @returns {Array} Lista de mensajes
 */
export const getAllMessages = async () => {
  const db = await getDb();
  const messages = await db.all('SELECT * FROM messages ORDER BY createdAt DESC');
  return messages;
};
