'use client';
import { css } from '../../../../../styled-system/css';
import Product from './Product';
import { useLanguage } from '../../../../../src/languages/LanguageContext';

// import { QrIndexT } from '../../../../src/instances/languages/translation/qr/index/ua';

export default function Products({ cartItems }: { cartItems: any[] }) {
  // const cart = useCart();
  const { lang } = useLanguage();

  return (
    cartItems.length > 0 && (
      <ul
        className={css({
          display: 'flex',
          flexDirection: 'column',
          rowGap: 'unit.v',
        })}
      >
        {cartItems.map((item) => {
          return (
            <Product
              item={item}
              key={item.name.ua + item.selectedPrice.capacity}
              lang={lang}
            />
          );
        })}
      </ul>
    )
  );
}
