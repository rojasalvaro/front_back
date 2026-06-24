/**
 * services/servicesService.js
 * Lógica de negocio para el módulo de servicios
 */

// Datos estáticos de servicios (en producción vendrían de una BD)
const services = [
  {
    id: 1,
    titulo: 'Desarrollo Web',
    descripcion: 'Creamos aplicaciones web modernas, rápidas y escalables utilizando las últimas tecnologías del mercado.',
    icono: '🌐',
    caracteristicas: ['React & Next.js', 'Node.js & Express', 'Bases de datos SQL/NoSQL', 'APIs REST & GraphQL'],
    precio: 'Desde $500',
  },
  {
    id: 2,
    titulo: 'Diseño UI/UX',
    descripcion: 'Diseñamos interfaces intuitivas y atractivas que mejoran la experiencia del usuario y aumentan conversiones.',
    icono: '🎨',
    caracteristicas: ['Investigación de usuarios', 'Wireframes y prototipos', 'Design Systems', 'Pruebas de usabilidad'],
    precio: 'Desde $300',
  },
  {
    id: 3,
    titulo: 'Aplicaciones Móviles',
    descripcion: 'Desarrollamos apps nativas e híbridas para iOS y Android con rendimiento excepcional.',
    icono: '📱',
    caracteristicas: ['React Native', 'Flutter', 'iOS & Android', 'Publicación en tiendas'],
    precio: 'Desde $800',
  },
  {
    id: 4,
    titulo: 'Consultoría Técnica',
    descripcion: 'Asesoramos a tu equipo en arquitectura de software, mejores prácticas y optimización de procesos.',
    icono: '💡',
    caracteristicas: ['Auditoría de código', 'Arquitectura de sistemas', 'Formación de equipos', 'Code review'],
    precio: 'Desde $150/h',
  },
  {
    id: 5,
    titulo: 'E-Commerce',
    descripcion: 'Construimos tiendas online completas con pasarelas de pago, gestión de inventario y análisis.',
    icono: '🛒',
    caracteristicas: ['Shopify & WooCommerce', 'Pasarelas de pago', 'Panel de administración', 'SEO optimizado'],
    precio: 'Desde $600',
  },
  {
    id: 6,
    titulo: 'Cloud & DevOps',
    descripcion: 'Desplegamos y gestionamos tu infraestructura en la nube con CI/CD y monitoreo continuo.',
    icono: '☁️',
    caracteristicas: ['AWS, GCP, Azure', 'Docker & Kubernetes', 'CI/CD pipelines', 'Monitoreo 24/7'],
    precio: 'Desde $400',
  },
];

/**
 * Obtiene todos los servicios disponibles
 * @returns {Array} Lista de servicios
 */
export const getAllServices = async () => {
  return services;
};

/**
 * Obtiene un servicio por ID
 * @param {number} id - ID del servicio
 * @returns {Object|null} Servicio encontrado o null
 */
export const getServiceById = async (id) => {
  return services.find((s) => s.id === parseInt(id)) || null;
};
