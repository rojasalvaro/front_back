/**
 * pages/Home/Home.jsx
 * Página de inicio con hero, stats, features y CTA
 */

import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

// Datos de estadísticas
const stats = [
  { value: '150+', label: 'Proyectos completados' },
  { value: '50+', label: 'Clientes satisfechos' },
  { value: '8+', label: 'Años de experiencia' },
  { value: '99%', label: 'Tasa de satisfacción' },
];

// Tecnologías usadas
const techs = ['React', 'Node.js', 'Vue.js', 'Python', 'AWS', 'Docker', 'PostgreSQL', 'MongoDB'];

function Home() {
  return (
    <div className={styles.homePage}>

      {/* ─── Hero Section ──────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.orb1}></div>
          <div className={styles.orb2}></div>
          <div className={styles.grid}></div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Disponibles para nuevos proyectos
          </div>

          <h1 className={styles.heroTitle}>
            Construimos el
            <span className={styles.gradient}> futuro digital</span>
            <br />de tu empresa
          </h1>

          <p className={styles.heroSubtitle}>
            Desarrollamos aplicaciones web y móviles de alto rendimiento.
            Combinamos diseño de vanguardia con tecnología de punta para
            crear experiencias digitales que generan resultados reales.
          </p>

          <div className={styles.heroCta}>
            <Link to="/services" className={styles.btnPrimary}>
              Ver Servicios
              <span>→</span>
            </Link>
            <Link to="/contact" className={styles.btnSecondary}>
              Hablar con Nosotros
            </Link>
          </div>

          {/* Tecnologías */}
          <div className={styles.techRow}>
            <span className={styles.techLabel}>Stack tecnológico:</span>
            <div className={styles.techTags}>
              {techs.map((t) => (
                <span key={t} className={styles.techTag}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats Section ─────────────────────────────────────────────── */}
      <section className={styles.stats}>
        <div className={styles.container}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statCard}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features Section ──────────────────────────────────────────── */}
      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>¿Por qué elegirnos?</h2>
            <p className={styles.sectionDesc}>
              No solo entregamos código, entregamos soluciones que escalan con tu negocio
            </p>
          </div>

          <div className={styles.featureGrid}>
            {[
              { icon: '🚀', title: 'Rendimiento Extremo', desc: 'Optimizamos cada línea de código para garantizar la máxima velocidad y eficiencia.' },
              { icon: '🎨', title: 'Diseño Premium', desc: 'Interfaces impresionantes que cautivan a tus usuarios y refuerzan tu marca.' },
              { icon: '🔒', title: 'Seguridad Total', desc: 'Implementamos las mejores prácticas de seguridad para proteger tus datos.' },
              { icon: '📈', title: 'Escalabilidad', desc: 'Arquitecturas preparadas para crecer junto a tu negocio sin límites.' },
              { icon: '🤝', title: 'Soporte Dedicado', desc: 'Acompañamiento continuo antes, durante y después del lanzamiento.' },
              { icon: '⚡', title: 'Entrega Rápida', desc: 'Metodología ágil que garantiza entregas puntuales sin sacrificar calidad.' },
            ].map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ───────────────────────────────────────────────── */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <div className={styles.ctaOrb}></div>
            <h2 className={styles.ctaTitle}>¿Listo para transformar tu idea en realidad?</h2>
            <p className={styles.ctaDesc}>
              Cuéntanos tu proyecto y te daremos una propuesta personalizada sin costo.
            </p>
            <Link to="/contact" className={styles.btnPrimary}>
              Comenzar ahora <span>→</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
