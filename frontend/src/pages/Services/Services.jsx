/**
 * pages/Services/Services.jsx
 * Página de servicios que carga datos desde la API del backend
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchServices } from '../../services/servicesService';
import styles from './Services.module.css';

function Services() {
  // ─── Estado ────────────────────────────────────────────────────────────────
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ─── Cargar servicios desde la API ─────────────────────────────────────────
  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchServices();
        setServices(data.data || []);
      } catch (err) {
        setError(err.message || 'No se pudieron cargar los servicios');
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  // ─── Renderizado ────────────────────────────────────────────────────────────
  return (
    <div className={styles.servicesPage}>

      {/* ─── Hero ─────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroOrb}></div>
        <div className={styles.container}>
          <div className={styles.heroTag}>Lo que hacemos</div>
          <h1 className={styles.heroTitle}>
            Servicios que <span className={styles.gradient}>impulsan</span><br />
            tu crecimiento
          </h1>
          <p className={styles.heroDesc}>
            Ofrecemos soluciones digitales completas, desde el diseño hasta el
            despliegue. Cada servicio está diseñado para maximizar tu ROI.
          </p>
        </div>
      </section>

      {/* ─── Lista de Servicios ─────────────────────────────────────── */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>

          {/* Estado de carga */}
          {loading && (
            <div className={styles.loadingState}>
              {[...Array(6)].map((_, i) => (
                <div key={i} className={styles.skeletonCard}>
                  <div className={styles.skeletonIcon}></div>
                  <div className={styles.skeletonLine}></div>
                  <div className={styles.skeletonLine} style={{ width: '80%' }}></div>
                  <div className={styles.skeletonLine} style={{ width: '60%' }}></div>
                </div>
              ))}
            </div>
          )}

          {/* Estado de error */}
          {error && !loading && (
            <div className={styles.errorState}>
              <span className={styles.errorIcon}>⚠️</span>
              <h3>No se pudieron cargar los servicios</h3>
              <p>{error}</p>
              <button
                className={styles.retryBtn}
                onClick={() => window.location.reload()}
              >
                Reintentar
              </button>
            </div>
          )}

          {/* Lista de servicios */}
          {!loading && !error && (
            <div className={styles.servicesGrid}>
              {services.map((service, i) => (
                <div
                  key={service.id}
                  className={styles.serviceCard}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className={styles.cardHeader}>
                    <div className={styles.serviceIcon}>{service.icono}</div>
                    <div className={styles.servicePriceBadge}>{service.precio}</div>
                  </div>

                  <h2 className={styles.serviceTitle}>{service.titulo}</h2>
                  <p className={styles.serviceDesc}>{service.descripcion}</p>

                  <ul className={styles.featureList}>
                    {service.caracteristicas.map((c) => (
                      <li key={c} className={styles.featureItem}>
                        <span className={styles.checkIcon}>✓</span>
                        {c}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className={styles.cardCta}>
                    Solicitar este servicio →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA Final ─────────────────────────────────────────────── */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>¿Necesitas algo personalizado?</h2>
            <p className={styles.ctaDesc}>
              Hablemos sobre tu proyecto y diseñamos la solución perfecta para ti.
            </p>
            <Link to="/contact" className={styles.btnPrimary}>
              Contactar ahora →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Services;
