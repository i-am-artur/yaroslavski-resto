'use client';

import CloseIconButton from '../../../../../../../src/ui/buttons/CloseIconButton';
import Modal from '../../../../../../../src/ui/modals/Modal';
import { useLanguage } from '../../../../../../../src/languages/LanguageContext';
import { localized } from '../../../../../../../src/languages/utils';
import { css } from '../../../../../../../styled-system/css';
import Prices from './Prices';

export default function FullView(props: {
  open: boolean;
  onClose?: () => void;
  product: any;
}) {
  const { lang } = useLanguage();

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <div
        className={css({
          height: '77%',
          right: 0,
          left: 0,
          bottom: 0,
          overflowY: 'scroll',
          padding: 'radius.xl',
          backgroundColor: 'white',
          borderTopLeftRadius: 'xl',
          borderTopRightRadius: 'xl',
          position: 'fixed',
          zIndex: 80,
          animation: 'from-bottom-animate .3s linear',
          // -ms-overflow-style: none;
          scrollbarWidth: 'none',
        })}
      >
        <div
          className={css({
            padding: 'item.h',
            display: 'flex',
            flexDirection: 'column',
            rowGap: 'box.v',
            border: 'none',
            fontSize: '1rem',
          })}
        >
          <h2
            className={css({
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'start',
              fontWeight: 'bold',
            })}
          >
            {localized(props.product.name, lang)}
            <CloseIconButton onClick={props.onClose} />
          </h2>
          <p>{localized(props.product.description, lang)}</p>
          <div
            className={css({
              overflowX: 'auto',
              width: '100%',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': {
                width: 0,
                background: 'transparent',
              },
            })}
          >
            <ul
              className={css({
                display: 'flex',
                columnGap: 'unit.h',
                justifyContent:
                  props.product.image?.full?.length > 1 ? 'flex-start' : 'center',
              })}
            >
              {props.product.image?.full?.map((el: any, i: number) => {
                return (
                  <li key={i}>
                    <img
                      className={css({
                        maxHeight: '320px',
                      })}
                      src={`${process.env.basePath}/assets/products/images/${el}`}
                      alt={localized(props.product.name, lang)}
                      loading='lazy'
                    />
                  </li>
                );
              })}
            </ul>
            <div
              className={css({
                marginTop: 'item.v',
              })}
            >
              <Prices value={props.product} />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
