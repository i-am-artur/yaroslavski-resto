import { IndexT } from './ua';
import { languageSelect } from '../../instances/languages/components/languageSelect/es';

export const menuIndexT = {
  name: 'Restaurante Yaroslavskiy',
  address: 'Calle Yaroslavska 17, Járkov, Ucrania',
  about: 'Sobre nosotros',
  workingHours: 'Horario',
  workingDays: 'Lun–Dom',
  phones: 'Teléfonos',
  ...languageSelect,
} satisfies IndexT;

export default menuIndexT;
