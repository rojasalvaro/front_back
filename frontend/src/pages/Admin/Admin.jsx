/**
 * pages/Admin/Admin.jsx
 * Panel de administrador para ver los mensajes de contacto
 */

import React, { useState, useEffect } from 'react';
import { fetchContactMessages } from '../../services/contactService';
import styles from './Admin.module.css';

function Admin() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar mensajes al montar el componente
  useEffect(() => {
    const loadMessages = async () => {
      try {
        setLoading(true);
        const response = await fetchContactMessages();
        setMessages(response.data || []);
      } catch (err) {
        setError(err.message || 'Error al cargar los mensajes');
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, []);

  // Formatear fecha
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className={styles.adminPage}>
      <div className={styles.container}>
        
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Panel de Administrador</h1>
            <p className={styles.subtitle}>Gestión de mensajes de contacto</p>
          </div>
          <div className={styles.statsBadge}>
            <span className={styles.statsNumber}>{messages.length}</span>
            <span className={styles.statsLabel}>Mensajes totales</span>
          </div>
        </header>

        {/* Estado de Carga */}
        {loading && (
          <div className={styles.loadingState}>
            <div className={styles.spinner}></div>
            <p>Cargando mensajes...</p>
          </div>
        )}

        {/* Estado de Error */}
        {error && !loading && (
          <div className={styles.errorState}>
            <span className={styles.errorIcon}>⚠️</span>
            <p>{error}</p>
            <button className={styles.btnRetry} onClick={() => window.location.reload()}>
              Reintentar
            </button>
          </div>
        )}

        {/* Lista vacía */}
        {!loading && !error && messages.length === 0 && (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📭</span>
            <h2>No hay mensajes</h2>
            <p>Aún no has recibido ningún mensaje de contacto.</p>
          </div>
        )}

        {/* Lista de Mensajes */}
        {!loading && !error && messages.length > 0 && (
          <div className={styles.messagesGrid}>
            {messages.map((msg) => (
              <div key={msg.id} className={styles.messageCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.senderInfo}>
                    <div className={styles.avatar}>
                      {msg.nombre.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className={styles.senderName}>{msg.nombre}</h3>
                      <a href={`mailto:${msg.email}`} className={styles.senderEmail}>
                        {msg.email}
                      </a>
                    </div>
                  </div>
                  <div className={styles.dateBadge}>
                    {formatDate(msg.createdAt)}
                  </div>
                </div>
                
                <div className={styles.messageBody}>
                  <p>{msg.mensaje}</p>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.idBadge}>ID: #{msg.id}</span>
                  <a href={`mailto:${msg.email}?subject=Respuesta a tu mensaje en DevStudio`} className={styles.btnReply}>
                    Responder ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
