import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuración para usar __dirname en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Variables de la base de datos
let dbInstance = null;

/**
 * Inicializa y retorna la conexión a la base de datos SQLite
 */
export const getDb = async () => {
  // Si ya existe la conexión, la reutilizamos
  if (dbInstance) {
    return dbInstance;
  }

  // Crear o abrir el archivo de la base de datos
  dbInstance = await open({
    filename: path.join(__dirname, '..', 'database.sqlite'),
    driver: sqlite3.Database
  });

  // Crear la tabla de mensajes si no existe
  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL,
      mensaje TEXT NOT NULL,
      leido BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('📦 Base de datos SQLite inicializada correctamente');
  return dbInstance;
};
