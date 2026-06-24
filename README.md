# DevStudio – Aplicación Web Full Stack Profesional

## 📁 Estructura del Proyecto

```
mi_servidor 1/
├── backend/                     # API REST con Express
│   ├── controllers/
│   │   ├── contactController.js
│   │   └── servicesController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── notFoundHandler.js
│   │   └── validate.js
│   ├── routes/
│   │   ├── contact.routes.js
│   │   └── services.routes.js
│   ├── services/
│   │   ├── contactService.js
│   │   └── servicesService.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/                    # Aplicación React + Vite
    ├── src/
    │   ├── components/
    │   │   ├── Navbar/
    │   │   │   ├── Navbar.jsx
    │   │   │   └── Navbar.module.css
    │   │   └── Footer/
    │   │       ├── Footer.jsx
    │   │       └── Footer.module.css
    │   ├── pages/
    │   │   ├── Home/
    │   │   ├── About/
    │   │   ├── Services/
    │   │   ├── Contact/
    │   │   └── NotFound/
    │   ├── routes/
    │   │   └── AppRoutes.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── contactService.js
    │   │   └── servicesService.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Instalación y Ejecución

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

El servidor corre en: `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

La app corre en: `http://localhost:5173`

> ⚠️ **Importante:** Inicia el backend **antes** que el frontend para que las llamadas a la API funcionen.

---

## 🌐 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Estado del servidor |
| GET | `/api/services` | Lista todos los servicios |
| GET | `/api/services/:id` | Obtiene un servicio por ID |
| POST | `/api/contact` | Envía formulario de contacto |
| GET | `/api/contact` | Lista mensajes de contacto |

### Ejemplo POST /api/contact

```json
{
  "nombre": "Juan García",
  "email": "juan@email.com",
  "mensaje": "Hola, me interesa su servicio de desarrollo web..."
}
```

---

## 🎨 Tecnologías

### Frontend
- **React 18** + **Vite** – Framework y bundler
- **React Router v6** – Navegación SPA
- **Axios** – Cliente HTTP con interceptores
- **CSS Modules** – Estilos encapsulados por componente

### Backend
- **Node.js** + **Express** – Servidor y framework
- **express-validator** – Validación de datos
- **cors** – Control de acceso desde el frontend
- **dotenv** – Variables de entorno
- **nodemon** – Hot reload en desarrollo

---

## 📡 Variables de Entorno

### backend/.env
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## 📄 Páginas

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/` | Inicio | Hero, estadísticas, features y CTA |
| `/about` | Sobre Nosotros | Historia, valores y equipo |
| `/services` | Servicios | Carga dinámica desde API con skeleton loader |
| `/contact` | Contacto | Formulario validado con confirmación de envío |
| `*` | 404 | Página de error para rutas inexistentes |

---

## ✅ Buenas Prácticas Implementadas

- **Arquitectura MVC** en el backend (Controllers + Services + Routes)
- **Middleware** de manejo de errores global
- **Validación dual**: frontend (inmediata) + backend (express-validator)
- **CSS Modules**: estilos encapsulados, sin conflictos
- **Interceptores Axios**: manejo centralizado de errores HTTP
- **Variables de entorno**: configuración externa con `.env`
- **Estados de carga**: skeleton loaders y spinners
- **Estados de error**: mensajes descriptivos y botón de reintento
- **Diseño responsive**: mobile-first, hamburger menu en móviles
- **Accesibilidad**: `aria-label`, `id` únicos, HTML semántico
- **SEO**: meta tags, títulos descriptivos, estructura de headings correcta
