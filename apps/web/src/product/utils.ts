export function capacityUnit(unit: string, lang: string) {
  switch (unit) {
    case 'g':
      return lang === 'ua' ? 'г' : 'g';
    case 'ball':
      return lang === 'ua' ? 'кулька' : 'scoop';
    case 'ml':
      return lang === 'ua' ? 'мл' : 'ml';
    case 'qty':
      return lang === 'ua' ? 'шт' : 'pcs';
    default:
      return '';
  }
}
