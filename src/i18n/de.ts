import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, Webentwickler',
  description:
    'Full-Stack-Webentwickler in Valencia, Spanien. Ich arbeite bei RGS+ und bin Mitgründer von Bloom Board und Bloom Fitness.',
  jobTitle: 'Full-Stack-Webentwickler',
  photoAlt: 'Juan Sáez García lächelt in einer Straße mit hellen Fassaden',
  changeLanguage: 'Sprache ändern',
  lead: 'Ich bin Full-Stack-Webentwickler in Valencia, Spanien. Ich arbeite bei RGS+ und bin Mitgründer von zwei Unternehmen: Bloom Board und Bloom Fitness.',
  what: {
    title: 'Was ich mache',
    body: 'Ich entwickle Webanwendungen von Anfang bis Ende: die Oberfläche, die API und die Datenbank. Im Frontend habe ich die meiste Erfahrung.',
    frontEnd: 'Frontend',
    backEnd: 'Backend',
    mobile: 'Mobil',
    data: 'Daten',
  },
  work: {
    title: 'Wo ich arbeite',
    role: 'Full-Stack-Entwickler',
    rgs: 'Cloud-Software zur Planung der Instandhaltung und Sanierung von Gebäuden. Ich arbeite an der neuen Version, mit Angular und Spring Boot.',
    wahoss: 'Außerdem entwickle ich WaHoSS, die App für die Bestandsaufnahme von Gebäuden vor Ort.',
    before: 'Davor',
    oscala: 'Dort habe ich im Mai 2023 angefangen und begonnen, an RGS+ zu arbeiten.',
    odec: 'März 2022 bis Mai 2023. Webanwendungen für öffentliche Einrichtungen und Berufsverbände in der Region Valencia.',
  },
  companies: {
    title: 'Meine Unternehmen',
    role: 'Mitgründer',
    board: 'Software zur Trainingsplanung für Trainingszentren, Coaches und alle, die allein trainieren. Ich leite die Entwicklung: Web, API und mobile App.',
    fitness: 'Zentrum für Training, Physiotherapie und Ernährung in Mislata, direkt neben Valencia. Hier ist Bloom Board entstanden, für unsere eigenen Kunden.',
  },
  projects: {
    title: 'Weitere Projekte',
    naming: 'npm-Paket, das Objektschlüssel zwischen camelCase, snake_case und anderen Formaten umwandelt.',
    investment: 'Vergleichsrechner für Anlageformen, auf Spanisch.',
    alloys: 'Legierungsrechner für das Spiel Vintage Story.',
  },
  contact: { title: 'Kontakt', body: 'Schreib mir per E-Mail oder auf LinkedIn.' },
  notFound: { title: 'Diese Seite gibt es nicht', link: 'Zur Startseite' },
} satisfies Copy;
