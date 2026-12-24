/** Every text on the page. One file per language implements this. */
export interface Copy {
  /** Browser tab and search results. */
  title: string;
  description: string;
  jobTitle: string;
  photoAlt: string;
  changeLanguage: string;
  lead: string;
  what: {
    title: string;
    body: string;
    frontEnd: string;
    backEnd: string;
    mobile: string;
    data: string;
  };
  work: {
    title: string;
    role: string;
    rgs: string;
    wahoss: string;
    before: string;
    oscala: string;
    odec: string;
  };
  companies: { title: string; role: string; board: string; fitness: string };
  projects: { title: string; naming: string; investment: string; alloys: string };
  contact: { title: string; body: string };
  notFound: { title: string; link: string };
}
