import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, développeur web',
  description:
    'Développeur web full-stack à Valence, en Espagne. Je travaille chez RGS+ et je suis cofondateur de Bloom Board et de Bloom Fitness.',
  jobTitle: 'Développeur web full-stack',
  photoAlt: 'Juan Sáez García souriant dans une rue aux façades claires',
  changeLanguage: 'Changer de langue',
  lead: 'Je suis développeur web full-stack à Valence, en Espagne. Je travaille chez RGS+ et je suis cofondateur de deux entreprises : Bloom Board et Bloom Fitness.',
  what: {
    title: 'Ce que je fais',
    body: 'Je développe des applications web de bout en bout : l’interface, l’API et la base de données. C’est en front-end que j’ai le plus d’expérience.',
    frontEnd: 'Front-end',
    backEnd: 'Back-end',
    mobile: 'Mobile',
    data: 'Données',
  },
  work: {
    title: 'Où je travaille',
    role: 'Développeur full-stack',
    rgs: 'Logiciel cloud pour planifier l’entretien et la rénovation des bâtiments. Je travaille sur sa nouvelle version, avec Angular et Spring Boot.',
    wahoss: 'Je développe aussi WaHoSS, l’application qui permet de faire l’inventaire d’un bâtiment sur place.',
    before: 'Avant',
    oscala: 'J’y suis entré en mai 2023 et c’est là que j’ai commencé à travailler sur RGS+.',
    odec: 'De mars 2022 à mai 2023. Applications web pour des organismes publics et professionnels de la région de Valence.',
  },
  companies: {
    title: 'Mes entreprises',
    role: 'Cofondateur',
    board: 'Logiciel de planification d’entraînements pour les centres, les coachs et ceux qui s’entraînent seuls. Je dirige le développement : web, API et application mobile.',
    fitness: 'Centre d’entraînement, de kinésithérapie et de nutrition à Mislata, à côté de Valence. Bloom Board est né ici, pour nos propres clients.',
  },
  projects: {
    title: 'Autres projets',
    naming: 'Paquet npm qui convertit les clés d’objets entre camelCase, snake_case et d’autres formats.',
    investment: 'Comparateur de véhicules d’investissement, en espagnol.',
    alloys: 'Calculateur d’alliages pour le jeu Vintage Story.',
  },
  contact: { title: 'Contact', body: 'Écrivez-moi par e-mail ou sur LinkedIn.' },
  notFound: { title: 'Cette page n’existe pas', link: 'Aller à l’accueil' },
} satisfies Copy;
