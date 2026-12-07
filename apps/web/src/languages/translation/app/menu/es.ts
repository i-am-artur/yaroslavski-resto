import { languageSelect } from '../../instances/languages/components/languageSelect/es';
import { categorySelect } from '../../instances/languages/components/selectCategory/es';
import { MenuT } from './ua';

export const catT = {
  ...languageSelect,
  ...categorySelect,
} satisfies MenuT;

export default catT;
