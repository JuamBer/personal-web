import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, desenvolupador web',
  description:
    'Desenvolupador web full-stack a València. Treballe en RGS+ i soc cofundador de Bloom Board i Bloom Fitness.',
  jobTitle: 'Desenvolupador web full-stack',
  photoAlt: 'Juan Sáez García somrient en un carrer de façanes clares',
  changeLanguage: 'Canviar d’idioma',
  lead: 'Soc desenvolupador web full-stack a València. Treballe en RGS+ i soc cofundador de dues empreses: Bloom Board i Bloom Fitness.',
  what: {
    title: 'Què faig',
    body: 'Faig aplicacions web de principi a fi: la interfície, l’API i la base de dades. On més experiència tinc és en el front end.',
    frontEnd: 'Front end',
    backEnd: 'Back end',
    mobile: 'Mòbil',
    data: 'Dades',
  },
  work: {
    title: 'On treballe',
    role: 'Desenvolupador full-stack',
    rgs: 'Programari al núvol per a planificar el manteniment i la renovació d’edificis. Treballe en la nova versió, amb Angular i Spring Boot.',
    wahoss: 'També desenvolupe WaHoSS, l’app per a fer l’inventari d’un edifici in situ.',
    before: 'Abans',
    oscala: 'Hi vaig entrar el maig de 2023 i allí vaig començar a treballar en RGS+.',
    odec: 'De març de 2022 a maig de 2023. Aplicacions web per a entitats públiques i professionals valencianes.',
  },
  companies: {
    title: 'Les meues empreses',
    role: 'Cofundador',
    board: 'Programari per a planificar entrenaments, per a centres, entrenadors i qui entrena pel seu compte. Porte el desenvolupament: web, API i app mòbil.',
    fitness: 'Centre d’entrenament, fisioteràpia i nutrició a Mislata, al costat de València. Bloom Board va nàixer ací, per als nostres propis clients.',
  },
  projects: {
    title: 'Altres projectes',
    naming: 'Paquet d’npm que converteix claus d’objectes entre camelCase, snake_case i altres formats.',
    investment: 'Comparador de vehicles d’inversió, en castellà.',
    alloys: 'Calculadora d’aliatges per al joc Vintage Story.',
  },
  contact: { title: 'Contacte', body: 'Escriu-me per correu o per LinkedIn.' },
  notFound: { title: 'Esta pàgina no existeix', link: 'Anar a l’inici' },
} satisfies Copy;
