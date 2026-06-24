/**
 * components/Navbar/Navbar.jsx
 * Navbar responsive con menú hamburguesa para móviles
 * Se resalta el link activo usando NavLink de React Router
 */

import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detectar scroll para cambiar el estilo del navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar menú al hacer click en un enlace
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={handleLinkClick}>
          <span className={styles.logoIcon}>⚡</span>
          <span className={styles.logoText}>Dev<strong>Studio</strong></span>
        </Link>

        {/* Links de navegación - Desktop */}
        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            onClick={handleLinkClick}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            onClick={handleLinkClick}
          >
            Sobre Nosotros
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            onClick={handleLinkClick}
          >
            Servicios
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            onClick={handleLinkClick}
          >
            Admin
          </NavLink>
          <NavLink
            to="/contact"
            className={`${styles.navLink} ${styles.ctaBtn}`}
            onClick={handleLinkClick}
          >
            Contacto
          </NavLink>
        </nav>

        {/* Botón hamburguesa - Mobile */}
        <button
          id="menu-toggle"
          className={`${styles.menuToggle} ${menuOpen ? styles.menuOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Overlay para cerrar menú en mobile */}
      {menuOpen && (
        <div className={styles.overlay} onClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}

export default Navbar;
