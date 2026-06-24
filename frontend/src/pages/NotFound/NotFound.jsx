/**
 * pages/NotFound/NotFound.jsx
 * Página 404 para rutas no encontradas
 */

import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.orb}></div>
      <div className={styles.content}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Página no encontrada</h1>
        <p className={styles.desc}>
          La página que buscas no existe o fue movida.
          Vuelve al inicio y continúa explorando.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.btnPrimary}>
            ← Volver al inicio
          </Link>
          <Link to="/contact" className={styles.btnSecondary}>
            Contactar soporte
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
