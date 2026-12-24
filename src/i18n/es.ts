import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, desarrollador web',
  description:
    'Desarrollador web full-stack en Valencia. Trabajo en RGS+ y soy cofundador de Bloom Board y Bloom Fitness.',
  jobTitle: 'Desarrollador web full-stack',
  photoAlt: 'Juan Sáez García sonriendo en una calle de fachadas claras',
  changeLanguage: 'Cambiar idioma',
  lead: 'Soy desarrollador web full-stack en Valencia. Trabajo en RGS+ y soy cofundador de dos empresas: Bloom Board y Bloom Fitness.',
  what: {
    title: 'Qué hago',
    body: 'Hago aplicaciones web de principio a fin: la interfaz, la API y la base de datos. Donde más experiencia tengo es en el front end.',
    frontEnd: 'Front end',
    backEnd: 'Back end',
    mobile: 'Móvil',
    data: 'Datos',
  },
  work: {
    title: 'Dónde trabajo',
    role: 'Desarrollador full-stack',
    rgs: 'Software en la nube para planificar el mantenimiento y la renovación de edificios. Trabajo en su nueva versión, con Angular y Spring Boot.',
    wahoss: 'También desarrollo WaHoSS, la app para hacer el inventario de un edificio in situ.',
    before: 'Antes',
    oscala: 'Entré en mayo de 2023 y allí empecé a trabajar en RGS+.',
    odec: 'De marzo de 2022 a mayo de 2023. Aplicaciones web para entidades públicas y profesionales valencianas.',
  },
  companies: {
    title: 'Mis empresas',
    role: 'Cofundador',
    board: 'Software para planificar entrenamientos, para centros, entrenadores y quien entrena por su cuenta. Llevo el desarrollo: web, API y app móvil.',
    fitness: 'Centro de entrenamiento, fisioterapia y nutrición en Mislata, junto a Valencia. Bloom Board nació aquí, para nuestros propios clientes.',
  },
  projects: {
    title: 'Otros proyectos',
    naming: 'Paquete de npm que convierte claves de objetos entre camelCase, snake_case y otros formatos.',
    investment: 'Comparador de fondos de inversión, PIAS y planes de pensiones.',
    alloys: 'Calculadora de aleaciones para el juego Vintage Story.',
  },
  contact: { title: 'Contacto', body: 'Escríbeme por correo o por LinkedIn.' },
  notFound: { title: 'Esta página no existe', link: 'Ir al inicio' },
} satisfies Copy;
