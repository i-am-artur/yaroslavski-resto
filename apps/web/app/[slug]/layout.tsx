import { css } from '../../styled-system/css';
import { languages, LanguageId } from '../../src/languages/data';
import LanguageProvider from '../../src/languages/LanguageContext';
import { CommonT } from '../../src/languages/translation/app/common/ua';
import CartContext from './(base)/_components/CartContext';
import HtmlLang from './_components/HtmlLang';

export async function generateStaticParams() {
  return languages.map((language) => ({
    slug: language.id,
  }));
}

export default async function SlugLayout(
  props: Readonly<{
    params: Promise<{ slug: string }>;
    children: React.ReactNode;
  }>
) {
  const lang = (await props.params).slug as LanguageId;
  const language = languages.find((el) => el.id === lang) ?? languages[0];
  const t = (await import(`../../src/languages/translation/app/common/${lang}`).then(
    (module) => module.default
  )) as CommonT;

  return (
    <div
      className={css({
        padding: ' {spacing.side.h}  {spacing.side.h} 0 {spacing.side.h}',
        sm: {
          paddingRight: 0,
        },
      })}
    >
      <HtmlLang lang={language.htmlLang} />
      <LanguageProvider lang={language.id} t={t}>
        <CartContext>{props.children}</CartContext>
      </LanguageProvider>
    </div>
  );
}
