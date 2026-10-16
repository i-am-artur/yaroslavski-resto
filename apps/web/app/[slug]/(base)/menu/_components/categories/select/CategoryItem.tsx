'use client';
import { useLanguage } from '../../../../../../../src/languages/LanguageContext';
import { localized } from '../../../../../../../src/languages/utils';

export default function CategoryItem({ category }: { category: any }) {
  const { lang } = useLanguage();

  return <option value={category.id}>{localized(category.name, lang)}</option>;
}
