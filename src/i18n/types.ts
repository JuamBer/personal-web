/** Every text on the page. One file per language implements this. */
export interface Copy {
  /** Browser tab and search results. */
  title: string;
  description: string;
  jobTitle: string;
  photoAlt: string;
  changeLanguage: string;
  /** Names the list of places for screen readers. */
  location: string;
  places: string[];
  lead: string;
  what: {
    title: string;
    body: string;
    /** Introduces the rows below. */
    endToEnd: string;
    web: Row;
    backend: Row;
    infra: Row;
    mobile: Row;
    ai: Row;
    tech: string;
  };
  work: {
    title: string;
    netherlands: string;
    valencia: string;
    /** Goes before a year: "since 2023". */
    since: string;
    rgs: string;
    wahoss: string;
    oscala: string;
    odec: string;
  };
  companies: { title: string; role: string; board: string; fitness: string };
  notFound: { title: string; link: string };
}

type Row = [name: string, text: string];
