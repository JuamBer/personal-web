import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, sviluppatore web',
  description:
    'Sviluppatore web full-stack a Valencia, in Spagna. Lavoro in RGS+ e sono cofondatore di Bloom Board e Bloom Fitness.',
  jobTitle: 'Sviluppatore web full-stack',
  photoAlt: 'Juan Sáez García sorridente in una via dalle facciate chiare',
  changeLanguage: 'Cambia lingua',
  lead: 'Sono uno sviluppatore web full-stack a Valencia, in Spagna. Lavoro in RGS+ e sono cofondatore di due aziende: Bloom Board e Bloom Fitness.',
  what: {
    title: 'Cosa faccio',
    body: 'Sviluppo applicazioni web dall’inizio alla fine: l’interfaccia, l’API e il database. È nel front end che ho più esperienza.',
    frontEnd: 'Front end',
    backEnd: 'Back end',
    mobile: 'Mobile',
    data: 'Dati',
  },
  work: {
    title: 'Dove lavoro',
    role: 'Sviluppatore full-stack',
    rgs: 'Software cloud per pianificare la manutenzione e la ristrutturazione degli edifici. Lavoro alla nuova versione, con Angular e Spring Boot.',
    wahoss: 'Sviluppo anche WaHoSS, l’app per fare l’inventario di un edificio sul posto.',
    before: 'Prima',
    oscala: 'Sono entrato a maggio 2023 e lì ho iniziato a lavorare a RGS+.',
    odec: 'Da marzo 2022 a maggio 2023. Applicazioni web per enti pubblici e professionali della regione di Valencia.',
  },
  companies: {
    title: 'Le mie aziende',
    role: 'Cofondatore',
    board: 'Software per pianificare gli allenamenti, per centri, allenatori e chi si allena da solo. Guido lo sviluppo: web, API e app mobile.',
    fitness: 'Centro di allenamento, fisioterapia e nutrizione a Mislata, accanto a Valencia. Bloom Board è nato qui, per i nostri clienti.',
  },
  projects: {
    title: 'Altri progetti',
    naming: 'Pacchetto npm che converte le chiavi degli oggetti tra camelCase, snake_case e altri formati.',
    investment: 'Comparatore di strumenti di investimento, in spagnolo.',
    alloys: 'Calcolatrice di leghe per il gioco Vintage Story.',
  },
  contact: { title: 'Contatti', body: 'Scrivimi via email o su LinkedIn.' },
  notFound: { title: 'Questa pagina non esiste', link: 'Vai alla pagina iniziale' },
} satisfies Copy;
