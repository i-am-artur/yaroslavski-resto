import { isLanguageId, LanguageId } from '../languages/data';

export const lsLanguageKey = 'language';

export function lsSaveLanguage(language: LanguageId) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(lsLanguageKey, language);
  }
}

export function lsGetLanguage(): LanguageId | null {
  if (typeof window !== 'undefined') {
    const language = window.localStorage.getItem(lsLanguageKey);
    if (isLanguageId(language)) return language;
  }

  return null;
}
