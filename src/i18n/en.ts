import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, web developer',
  description:
    'Full-stack web developer in Valencia, Spain. I work at RGS+ and I am co-founder of Bloom Board and Bloom Fitness.',
  jobTitle: 'Full-stack web developer',
  photoAlt: 'Juan Sáez García smiling on a street with pale stone façades',
  changeLanguage: 'Change language',
  lead: 'I’m a full-stack web developer in Valencia, Spain. I work at RGS+ and I’m co-founder of two companies: Bloom Board and Bloom Fitness.',
  what: {
    title: 'What I do',
    body: 'I build web applications from start to finish: the interface, the API and the database. Front end is where I have the most experience.',
    frontEnd: 'Front end',
    backEnd: 'Back end',
    mobile: 'Mobile',
    data: 'Data',
  },
  work: {
    title: 'Where I work',
    role: 'Full-stack developer',
    rgs: 'Cloud software for planning the maintenance and renovation of buildings. I work on its new version, with Angular and Spring Boot.',
    wahoss: 'I also develop WaHoSS, the app for taking inventory of a building on site.',
    before: 'Before',
    oscala: 'I joined in May 2023 and started working on RGS+ there.',
    odec: 'March 2022 to May 2023. Web applications for public and professional bodies in the Valencia region.',
  },
  companies: {
    title: 'My companies',
    role: 'Co-founder',
    board: 'Software for planning workouts, for training centres, coaches and people who train on their own. I lead development: web, API and mobile app.',
    fitness: 'A training, physiotherapy and nutrition centre in Mislata, next to Valencia. Bloom Board started here, for our own clients.',
  },
  projects: {
    title: 'Other projects',
    naming: 'npm package that converts object keys between camelCase, snake_case and other formats.',
    investment: 'Comparison tool for investment vehicles, in Spanish.',
    alloys: 'Alloy calculator for the game Vintage Story.',
  },
  contact: { title: 'Contact', body: 'Write to me by email or on LinkedIn.' },
  notFound: { title: 'This page doesn’t exist', link: 'Go to the home page' },
} satisfies Copy;
