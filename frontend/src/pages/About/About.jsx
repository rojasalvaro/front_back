/**
 * pages/About/About.jsx
 * Página Sobre Nosotros con historia, valores y equipo
 */

import React from 'react';
import styles from './About.module.css';

const team = [
  { name: 'Alvaro García', role: 'CEO & Full Stack Developer', emoji: '👨‍💻', skills: ['React', 'Node.js', 'AWS'] },
  { name: 'María López', role: 'UI/UX Designer', emoji: '👩‍🎨', skills: ['Figma', 'Design Systems', 'Motion'] },
  { name: 'Carlos Ruiz', role: 'Backend Engineer', emoji: '👨‍🔧', skills: ['Python', 'Docker', 'PostgreSQL'] },
  { name: 'Ana Torres', role: 'Mobile Developer', emoji: '👩‍💻', skills: ['React Native', 'Flutter', 'iOS'] },
];

const values = [
  { icon: '💎', title: 'Excelencia', desc: 'Cada proyecto lo tratamos como si fuera el nuestro propio.' },
  { icon: '🔍', title: 'Transparencia', desc: 'Comunicación clara y honesta en cada etapa del proyecto.' },
  { icon: '🌱', title: 'Innovación', desc: 'Siempre aprendiendo y adoptando las mejores tecnologías.' },
  { icon: '🤝', title: 'Compromiso', desc: 'Cumplimos lo que prometemos, en tiempo y forma.' },
];

function About() {
  return (
    <div className={styles.aboutPage}>

      {/* ─── Hero ────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroOrb}></div>
        <div className={styles.container}>
          <div className={styles.heroTag}>Sobre Nosotros</div>
          <h1 className={styles.heroTitle}>
            Somos <span className={styles.gradient}>apasionados</span><br />
            por la tecnología
          </h1>
          <p className={styles.heroDesc}>
            Desde 2016, ayudamos a empresas y emprendedores a construir
            productos digitales extraordinarios. Somos un equipo de ingenieros
            y diseñadores comprometidos con la excelencia.
          </p>
        </div>
      </section>

      {/* ─── Historia ───────────────────────────────────────────────────── */}
      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyText}>
              <h2 className={styles.storyTitle}>Nuestra Historia</h2>
              <p>
                DevStudio nació en Buenos Aires en 2016 como un pequeño estudio
                de dos desarrolladores con una gran ambición: crear software
                que realmente importara. Desde proyectos freelance hasta equipos
                completos de desarrollo, crecimos sin perder nuestra esencia.
              </p>
              <p>
                Hoy somos un equipo multidisciplinario de 12 profesionales
                apasionados por crear experiencias digitales que marquen la diferencia.
                Hemos trabajado con startups, pymes y empresas internacionales
                en más de 15 países.
              </p>
              <div className={styles.storyStats}>
                <div className={styles.storyStat}>
                  <strong>2016</strong><span>Fundación</span>
                </div>
                <div className={styles.storyStat}>
                  <strong>12</strong><span>Profesionales</span>
                </div>
                <div className={styles.storyStat}>
                  <strong>15+</strong><span>Países</span>
                </div>
              </div>
            </div>
            <div className={styles.storyVisual}>
              <div className={styles.visualCard}>
                <div className={styles.visualLine}></div>
                {[
                  { year: '2016', text: 'Fundación del estudio' },
                  { year: '2018', text: 'Primer cliente internacional' },
                  { year: '2020', text: '50 proyectos completados' },
                  { year: '2022', text: 'Expansión a 12 países' },
                  { year: '2024', text: '150+ proyectos exitosos' },
                ].map((item) => (
                  <div key={item.year} className={styles.timelineItem}>
                    <div className={styles.timelineYear}>{item.year}</div>
                    <div className={styles.timelineDot}></div>
                    <div className={styles.timelineText}>{item.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Valores ────────────────────────────────────────────────────── */}
      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nuestros Valores</h2>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <div key={i} className={styles.valueCard}>
                <div className={styles.valueIcon}>{v.icon}</div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Equipo ─────────────────────────────────────────────────────── */}
      <section className={styles.team}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nuestro Equipo</h2>
          <p className={styles.sectionDesc}>Las personas detrás de cada proyecto</p>
          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <div key={i} className={styles.memberCard}>
                <div className={styles.memberAvatar}>{member.emoji}</div>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
                <div className={styles.memberSkills}>
                  {member.skills.map((skill) => (
                    <span key={skill} className={styles.skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
