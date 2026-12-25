import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, full-stack developer',
  description:
    'Full-stack developer in Valencia, Spain, and co-founder of Bloom Board and Bloom Fitness. I find what a business needs and build the software that solves it.',
  jobTitle: 'Full-stack developer',
  photoAlt: 'Juan Sáez García smiling on a street with pale stone façades',
  changeLanguage: 'Change language',
  lead: 'I find what a business needs and build the software that solves it, from start to finish. I’m a full-stack developer in Valencia, Spain, and co-founder of Bloom Board and Bloom Fitness.',
  what: {
    title: 'What I do',
    body: 'Having two companies has taught me to see problems from the inside: what wastes time, what is worth paying for and what nobody needs. So before writing code, I look for the real need and the best way to solve it.',
    story: 'Bloom Board started that way. At our own centre, no tool planned workouts in the detail we needed, so we made one. Today other centres and coaches use it too.',
    endToEnd: 'I can take on a whole product:',
    web: ['Web', 'Management apps, public websites and real-time screens.'],
    backend: ['Backend', 'APIs, databases and integrations with other services.'],
    infra: ['Infrastructure', 'Deploying and running it in the cloud, on AWS.'],
    mobile: ['Mobile', 'iOS and Android apps, published on the App Store and Google Play.'],
    ai: ['AI', 'I use it every day to move faster, and I build it into the product: Bloom Board works with Claude, ChatGPT and Gemini.'],
    tech: 'Technologies',
  },
  work: {
    title: 'Where I work',
    role: 'Full-stack developer',
    since: 'since',
    rgs: 'Cloud software for planning the maintenance and renovation of buildings. I redesigned and developed its new version, along with a mobile app.',
    wahoss: 'App for taking inventory of a building on site, with photos, measurements and quantities that then feed the quote. I develop the web app and the backend.',
    oscala: 'A Valencia company that develops software for clients in northern Europe. It’s where I started working on RGS+.',
    odec: 'Web applications for public and professional bodies in the Valencia region, including an online public services office.',
  },
  companies: {
    title: 'My companies',
    role: 'Co-founder',
    board: 'Software for planning workouts, for training centres, coaches and people who train on their own. I lead all the development: web, API, infrastructure and mobile app.',
    fitness: 'A training, physiotherapy and nutrition centre in Mislata, next to Valencia. Every new Bloom Board feature is tested here before it reaches anyone else.',
  },
  notFound: { title: 'This page doesn’t exist', link: 'Go to the home page' },
} satisfies Copy;
