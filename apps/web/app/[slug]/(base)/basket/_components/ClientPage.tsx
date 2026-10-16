'use client';
import { button } from '@repo/shared/styled-system/recipes';
import NextLink from 'next/link';
import { Fragment, useState } from 'react';
import { css, cx } from '../../../../../styled-system/css';
import Order from './Order';
import Products from './Products';
import Total from './Total';
import { useAppContext } from '../../../../../src/app/context/AppContext';
import { useLanguage } from '../../../../../src/languages/LanguageContext';
import { useCart } from '../../_components/CartContext';
import ClientContacts from './ClientContacts';
// import { QrIndexT } from '../../../../src/instances/languages/translation/qr/index/ua';

export type ClientContactsType = {
  name: string;
  address: string;
  phone: string;
  email: string;
  comment: string;
  acceptConditions: boolean;
};

export const defaultContactError = {
  name: false,
  address: false,
  phone: false,
  email: false,
  acceptConditions: false,
};

export default function ClientPage() {
  const appCtx = useAppContext();
  const cart = useCart();
  const { lang, t } = useLanguage();
  const [orderIsSent, setOrderIsSent] = useState(false);
  const [clientContacts, setClientContacts] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    comment: '',
    acceptConditions: false,
  });
  const [contactError, setContactError] = useState(defaultContactError);
  const total = cart.cartItems.reduce(
    (acc, curr) => acc + curr.selectedPrice.value * curr.quantity,
    0
  );
  const cartIsEmpty = cart.cartItems.length === 0;

  return (
    <Fragment>
      <main className={css({ padding: 'side.h' })}>
        {!orderIsSent &&
          !cartIsEmpty &&
          (appCtx?.table?.id || appCtx?.delivery?.isDelivery) && (
            <Fragment>
              <div
                className={css({
                  display: 'flex',
                  justifyContent: 'space-between',
                })}
              >
                <h4>{t.basket.item}</h4>
                <h4>{t.basket.quantity}</h4>
              </div>
              <div
                title='divider'
                className={css({
                  marginTop: 'unit.v',
                  marginBottom: 'item.v',
                  height: 1,
                  width: '100%',
                  backgroundColor: '#ccc',
                })}
              />
              <Products cartItems={cart.cartItems} />

              <div
                className={css({
                  display: 'flex',
                  justifyContent: 'flex-end',
                  fontSize: '1.2rem',
                  marginTop: 'unit.v',
                })}
              >
                <span>
                  {t.basket.total}: <Total value={total} /> &#8372;
                </span>
                <span className={css({ marginLeft: 'unit.h' })}> </span>
              </div>
              {appCtx.delivery?.isDelivery && (
                <ClientContacts
                  newClientContacts={clientContacts}
                  onChange={setClientContacts}
                  contactError={contactError}
                />
              )}

              <Order
                onOrder={() => setOrderIsSent(true)}
                clientContacts={clientContacts}
                onContactError={setContactError}
              />
            </Fragment>
          )}
        {orderIsSent && (
          <h1
            className={css({ marginTop: '100px', textAlign: 'center', color: 'green' })}
          >
            {t.basket.thankYou}
          </h1>
        )}
        {(cartIsEmpty || (!appCtx?.table?.id && !appCtx?.delivery?.isDelivery)) && (
          <NextLink
            href={`/${lang}/menu`}
            className={cx(
              button({ color: 'primary', variant: 'solid' }),
              css({
                marginTop: '100px',
                display: 'block',
                textAlign: 'center',
                width: 'initial',

                sm: {
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  width: 'fit-content',
                },
              })
            )}
          >
            {t.basket.backToMenu}
          </NextLink>
        )}
      </main>
    </Fragment>
  );
}
