import NextLink from 'next/link';
import { css } from '../../../../styled-system/css';
import Arrows from '../../../../src/ui/icons/Arrows';
import { useLanguage } from '../../../../src/languages/LanguageContext';
import { localized } from '../../../../src/languages/utils';

export default function Category({ category }: { category: any }) {
  const { lang } = useLanguage();

  return (
    <li key={category.id}>
      <NextLink
        href={`/${lang}/menu?cat1=${category.id}`}
        className={css({
          display: 'flex',
          fontSize: '1.5rem',
          fontWeight: 600,
          justifyContent: 'space-between',
          alignItems: 'center',
        })}
      >
        {localized(category.name, lang)}
        <Arrows />
      </NextLink>
    </li>
  );
}
