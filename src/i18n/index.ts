import type { Copy } from './types';
import es from './es';
import en from './en';
import ca from './ca';
import fr from './fr';
import it from './it';
import pt from './pt';
import nl from './nl';
import de from './de';
import no from './no';

export type { Copy };
export const DEFAULT_LANG = 'es';
export const COPY = { es, en, ca, fr, it, pt, nl, de, no } satisfies Record<string, Copy>;
export type Lang = keyof typeof COPY;
export const LANGS = Object.keys(COPY) as Lang[];

export const LANG_NAMES: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
  ca: 'Valencià / Català',
  fr: 'Français',
  it: 'Italiano',
  pt: 'Português',
  nl: 'Nederlands',
  de: 'Deutsch',
  no: 'Norsk',
};

/** Spanish lives at the root, every other language under its prefix. */
export const langPath = (lang: Lang) => (lang === DEFAULT_LANG ? '/' : `/${lang}/`);
