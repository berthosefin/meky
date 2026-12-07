import { en } from './en';
import { fr } from './fr';

export type Language = 'fr' | 'en';
export type TranslationKey = keyof typeof fr;
export type TranslationParams = Record<string, string | number>;

const dictionaries: Record<Language, Record<TranslationKey, string>> = { fr, en };

export function resolveLanguage(languageCode?: string): Language {
  return languageCode === 'en' ? 'en' : 'fr';
}

export function translate(
  language: Language,
  key: TranslationKey,
  params?: TranslationParams
): string {
  const template = dictionaries[language][key] ?? dictionaries.fr[key] ?? String(key);
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
  );
}
