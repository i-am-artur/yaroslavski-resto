const units: { [unit: string]: { [lang: string]: string } } = {
  g: { ua: 'г', en: 'g', es: 'g' },
  ball: { ua: 'кулька', en: 'scoop', es: 'bola' },
  ml: { ua: 'мл', en: 'ml', es: 'ml' },
  qty: { ua: 'шт', en: 'pcs', es: 'uds.' },
};

export function capacityUnit(unit: string, lang: string) {
  const labels = units[unit];
  if (!labels) return '';

  return labels[lang] ?? labels.en;
}
