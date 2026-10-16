import { IndexT } from './ua';
import { languageSelect } from '../../instances/languages/components/languageSelect/en';

export const menuIndexT = {
  name: 'Yaroslavskiy Restaurant',
  address: '17 Yaroslavska St, Kharkiv, Ukraine',
  about: 'About us',
  workingHours: 'Opening hours',
  workingDays: 'Mon–Sun',
  phones: 'Phones',
  ...languageSelect,
} satisfies IndexT;

export default menuIndexT;
