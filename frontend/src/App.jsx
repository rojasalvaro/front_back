/**
 * App.jsx - Componente raíz con la configuración de rutas
 * Usa React Router v6 para la navegación entre páginas
 */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar visible en todas las páginas */}
      <Navbar />

      {/* Contenido principal con las rutas */}
      <main>
        <AppRoutes />
      </main>

      {/* Footer visible en todas las páginas */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
