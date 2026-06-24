/**
 * routes/AppRoutes.jsx
 * Centraliza todas las rutas de la aplicación
 */

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Services from '../pages/Services/Services';
import Contact from '../pages/Contact/Contact';
import Admin from '../pages/Admin/Admin';
import NotFound from '../pages/NotFound/NotFound';

function AppRoutes() {
  return (
    <Routes>
      {/* Página de inicio */}
      <Route path="/" element={<Home />} />

      {/* Sobre Nosotros */}
      <Route path="/about" element={<About />} />

      {/* Servicios */}
      <Route path="/services" element={<Services />} />

      {/* Contacto */}
      <Route path="/contact" element={<Contact />} />

      {/* Admin Panel */}
      <Route path="/admin" element={<Admin />} />

      {/* Página 404 para rutas no encontradas */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
