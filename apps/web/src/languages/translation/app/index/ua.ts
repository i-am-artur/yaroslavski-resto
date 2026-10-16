import { languageSelect } from '../../instances/languages/components/languageSelect/ua';

export const indexT = {
  name: 'Ресторан «Ярославський»',
  address: 'вул. Ярославська, 17, Харків',
  about: 'Про заклад',
  workingHours: 'Години роботи',
  workingDays: 'Пн–Нд',
  phones: 'Телефони',
  ...languageSelect,
};

export default indexT;

export type IndexT = typeof indexT;
