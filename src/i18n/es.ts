import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, desarrollador full-stack',
  description:
    'Desarrollador full-stack en Valencia y cofundador de Bloom Board y Bloom Fitness. Detecto qué necesita un negocio y construyo el software que lo resuelve.',
  jobTitle: 'Desarrollador full-stack',
  photoAlt: 'Juan Sáez García sonriendo en una calle de fachadas claras',
  changeLanguage: 'Cambiar idioma',
  lead: 'Detecto qué necesita un negocio y construyo el software que lo resuelve, de principio a fin. Soy desarrollador full-stack en Valencia y cofundador de Bloom Board y Bloom Fitness.',
  what: {
    title: 'Qué hago',
    body: 'Tener dos empresas me ha enseñado a ver los problemas desde dentro: qué hace perder tiempo, qué merece la pena pagar y qué sobra. Por eso, antes de escribir código, busco qué hace falta de verdad y cuál es la mejor forma de resolverlo.',
    story: 'Bloom Board nació así. En nuestro centro, ninguna herramienta planificaba los entrenamientos con el detalle que necesitábamos, y la creamos nosotros. Hoy también la usan otros centros y entrenadores.',
    endToEnd: 'Puedo llevar un producto entero:',
    web: ['Web', 'Aplicaciones de gestión, webs públicas y pantallas en tiempo real.'],
    backend: ['Backend', 'APIs, bases de datos e integraciones con otros servicios.'],
    infra: ['Infraestructura', 'Despliegue y funcionamiento en la nube, con AWS.'],
    mobile: ['Móvil', 'Apps para iOS y Android, publicadas en App Store y Google Play.'],
    ai: ['IA', 'La uso a diario para avanzar más rápido y la integro en el producto: Bloom Board funciona con Claude, ChatGPT y Gemini.'],
    tech: 'Tecnologías',
  },
  work: {
    title: 'Dónde trabajo',
    role: 'Desarrollador full-stack',
    since: 'desde',
    rgs: 'Software en la nube para planificar el mantenimiento y la renovación de edificios. He rediseñado y desarrollado su nueva versión, junto con una app móvil.',
    wahoss: 'App para hacer el inventario de un edificio in situ, con fotos, medidas y cantidades que luego sirven para el presupuesto. Desarrollo la web y el backend.',
    oscala: 'Empresa de Valencia que desarrolla software para clientes del norte de Europa. Con ella empecé a trabajar en RGS+.',
    odec: 'Aplicaciones web para entidades públicas y profesionales valencianas, entre ellas una sede electrónica.',
  },
  companies: {
    title: 'Mis empresas',
    role: 'Cofundador',
    board: 'Software para planificar entrenamientos, para centros, entrenadores y quien entrena por su cuenta. Llevo todo el desarrollo: web, API, infraestructura y app móvil.',
    fitness: 'Centro de entrenamiento, fisioterapia y nutrición en Mislata, junto a Valencia. Aquí se prueba cada novedad de Bloom Board antes de que llegue a nadie más.',
  },
  notFound: { title: 'Esta página no existe', link: 'Ir al inicio' },
} satisfies Copy;
