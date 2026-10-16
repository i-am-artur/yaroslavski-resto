import { css } from '../../styled-system/css';
import CartContext from './(base)/_components/CartContext';
import HtmlLang from './_components/HtmlLang';

export async function generateStaticParams() {
  return ['ua', 'en'].map((lang) => ({
    slug: lang,
  }));
}

export default async function SlugLayout(
  props: Readonly<{
    params: Promise<{ slug: string }>;
    children: React.ReactNode;
  }>
) {
  return (
    <div
      className={css({
        padding: ' {spacing.side.h}  {spacing.side.h} 0 {spacing.side.h}',
        sm: {
          paddingRight: 0,
        },
      })}
    >
      <HtmlLang lang={(await props.params).slug} />
      <CartContext>{props.children}</CartContext>
    </div>
  );
}
