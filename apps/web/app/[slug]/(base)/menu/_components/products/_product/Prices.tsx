'use client';
import { faUtensils } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import dynamic from 'next/dynamic';
import { Fragment, useState } from 'react';
import {
  useAppContext,
  useOrderingContext,
} from '../../../../../../../src/app/context/AppContext';
import { useLanguage } from '../../../../../../../src/languages/LanguageContext';
import { capacityUnit } from '../../../../../../../src/product/utils';
import { css, cx } from '../../../../../../../styled-system/css';
import { button, stack } from '../../../../../../../styled-system/recipes';
import { useCartDispatch } from '../../../../_components/CartContext';

const AddedOrder = dynamic(() => import('./AddedOrder'));

export default function Prices(props: { value: any }) {
  const { lang, t } = useLanguage();
  const appCtx = useAppContext();
  const cartDispatch = useCartDispatch();

  const { canOrder, prices } = useOrderingContext();
  const [showAddedOrder, setShowAddedOrder] = useState(false);

  // Keep the chosen size, not the price: the price always comes from the active mode's list.
  const price = prices(props.value);
  const [selectedCapacity, setSelectedCapacity] = useState<any>(null);
  const selectedPrice =
    price.find((el: any) => el.capacity === selectedCapacity) ?? price[0];

  return (
    price.length > 0 && (
      <Fragment>
        <ul
          className={cx(
            stack(),
            css({
              rowGap: 'unit.v',
              flexDirection: canOrder ? 'row' : 'column',
              columnGap: 'unit.h',
            })
          )}
        >
          {price.map((el: any) => {
            return (
              <li
                key={el.capacity}
                className={cx(
                  css({
                    width: 'fit-content',
                    display: 'flex',
                    alignItems: 'center',
                    columnGap: '4px',
                    // rowGap: '4px',
                  })
                )}
              >
                {canOrder && price.length > 1 ? (
                  <button
                    onClick={() => setSelectedCapacity(el.capacity)}
                    disabled={canOrder ? false : true}
                    className={cx(
                      canOrder &&
                        css({
                          zIndex: 0,
                          padding: '2px',
                          border:
                            selectedPrice.capacity === el.capacity
                              ? '2px solid black'
                              : '2px solid #808080',
                          color:
                            selectedPrice.capacity === el.capacity ? 'black' : '#6d6d6d',
                          borderRadius: '4px',
                          fontWeight:
                            selectedPrice.capacity === el.capacity ? 'bolder' : 'normal',
                          backgroundColor:
                            selectedPrice.capacity === el.capacity ? '#f5f5f5' : 'white',
                        })
                    )}
                  >
                    {el.capacity} {capacityUnit(props.value.capacityUnit, lang)} -{' '}
                    <span>{el.value} &#8372;</span>
                  </button>
                ) : (
                  <Fragment>
                    {el.capacity} {capacityUnit(props.value.capacityUnit, lang)} -{' '}
                    <span>{el.value} &#8372;</span>
                  </Fragment>
                )}
              </li>
            );
          })}
        </ul>

        {canOrder && (
          <button
            onClick={() => {
              cartDispatch.setCartItems((pre) => {
                const category = appCtx?.categories.value.find(
                  (el) => el.id === props.value.categories[0]
                );
                const parentCategory = appCtx?.categories.value.find(
                  (el) => el.id === category?.parentId
                );
                const topCategory = appCtx?.categories.value.find(
                  (el) => el.id === parentCategory?.parentId
                );
                if (
                  !pre.some((el) => {
                    const { quantity, ...productInBasket } = el;
                    return (
                      JSON.stringify(productInBasket) ===
                      JSON.stringify({
                        ...props.value,
                        selectedPrice,
                        category: `${topCategory ? topCategory?.name['ua'] + ', ' : ''}${parentCategory ? parentCategory?.name['ua'] + ', ' : ''}${category?.name['ua']}`,
                      })
                    );
                  })
                )
                  return [
                    ...pre,
                    {
                      ...props.value,
                      selectedPrice,
                      quantity: 1,
                      category: `${topCategory ? topCategory?.name['ua'] + ', ' : ''}${parentCategory ? parentCategory?.name['ua'] + ', ' : ''}${category?.name['ua']}`,
                    },
                  ];
                return pre;
              });
              setShowAddedOrder(true);
            }}
            className={cx(button())}
          >
            <FontAwesomeIcon icon={faUtensils} size='lg' />
            {t.product.addToOrder}
          </button>
        )}
        {showAddedOrder && canOrder && (
          <AddedOrder open={showAddedOrder} onClose={() => setShowAddedOrder(false)} />
        )}
      </Fragment>
    )
  );
}
