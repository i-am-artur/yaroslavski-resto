// Menu data stores text as `{ ua, en, es }`. Untranslated values fall back to Ukrainian.
export function localized(
  value: { [lang: string]: string | undefined } | undefined,
  lang: string
): string {
  const translated = value?.[lang];
  if (translated && translated.trim() !== '') return translated;

  return value?.ua ?? '';
}
