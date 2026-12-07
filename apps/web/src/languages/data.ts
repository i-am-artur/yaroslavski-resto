// `id` is the URL slug; `htmlLang` is the BCP 47 code for <html lang>.
export const languages = [
  { id: 'ua', fullName: 'Українська', htmlLang: 'uk' },
  { id: 'en', fullName: 'English', htmlLang: 'en' },
  { id: 'es', fullName: 'Español', htmlLang: 'es' },
] as const;

export type Language = (typeof languages)[number];
export type LanguageId = Language['id'];

export const defaultLanguage: LanguageId = 'ua';

export function isLanguageId(value: unknown): value is LanguageId {
  return languages.some((language) => language.id === value);
}
