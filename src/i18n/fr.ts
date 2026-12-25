import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, développeur full-stack',
  description:
    'Développeur full-stack à Valence, en Espagne, et cofondateur de Bloom Board et de Bloom Fitness. Je repère ce dont une entreprise a besoin et je crée le logiciel qui y répond.',
  jobTitle: 'Développeur full-stack',
  photoAlt: 'Juan Sáez García souriant dans une rue aux façades claires',
  changeLanguage: 'Changer de langue',
  lead: 'Je repère ce dont une entreprise a besoin et je crée le logiciel qui y répond, de bout en bout. Je suis développeur full-stack à Valence, en Espagne, et cofondateur de Bloom Board et de Bloom Fitness.',
  what: {
    title: 'Ce que je fais',
    body: 'Avoir deux entreprises m’a appris à voir les problèmes de l’intérieur : ce qui fait perdre du temps, ce qui vaut la peine d’être payé et ce qui est superflu. Avant d’écrire du code, je cherche donc le vrai besoin et la meilleure façon d’y répondre.',
    story: 'Bloom Board est né ainsi. Dans notre propre centre, aucun outil ne planifiait les entraînements avec le niveau de détail qu’il nous fallait, alors nous l’avons créé. Aujourd’hui, d’autres centres et coachs l’utilisent aussi.',
    endToEnd: 'Je peux prendre en charge un produit entier :',
    web: ['Web', 'Applications de gestion, sites publics et écrans en temps réel.'],
    backend: ['Back-end', 'API, bases de données et intégrations avec d’autres services.'],
    infra: ['Infrastructure', 'Déploiement et exploitation dans le cloud, avec AWS.'],
    mobile: ['Mobile', 'Applications iOS et Android, publiées sur l’App Store et Google Play.'],
    ai: ['IA', 'Je l’utilise tous les jours pour avancer plus vite et je l’intègre au produit : Bloom Board fonctionne avec Claude, ChatGPT et Gemini.'],
    tech: 'Technologies',
  },
  work: {
    title: 'Où je travaille',
    role: 'Développeur full-stack',
    since: 'depuis',
    rgs: 'Logiciel cloud pour planifier l’entretien et la rénovation des bâtiments. J’ai repensé et développé sa nouvelle version, ainsi qu’une application mobile.',
    wahoss: 'Application pour faire l’inventaire d’un bâtiment sur place, avec des photos, des mesures et des quantités qui servent ensuite au devis. Je développe le web et le back-end.',
    oscala: 'Entreprise de Valence qui développe des logiciels pour des clients d’Europe du Nord. C’est là que j’ai commencé à travailler sur RGS+.',
    odec: 'Applications web pour des organismes publics et professionnels de la région de Valence, dont un guichet administratif en ligne.',
  },
  companies: {
    title: 'Mes entreprises',
    role: 'Cofondateur',
    board: 'Logiciel de planification d’entraînements pour les centres, les coachs et ceux qui s’entraînent seuls. Je dirige tout le développement : web, API, infrastructure et application mobile.',
    fitness: 'Centre d’entraînement, de kinésithérapie et de nutrition à Mislata, à côté de Valence. Chaque nouveauté de Bloom Board est testée ici avant d’arriver chez les autres.',
  },
  notFound: { title: 'Cette page n’existe pas', link: 'Aller à l’accueil' },
} satisfies Copy;
