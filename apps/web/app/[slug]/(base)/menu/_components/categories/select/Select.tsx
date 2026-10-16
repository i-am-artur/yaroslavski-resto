'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useAppContext } from '../../../../../../../src/app/context/AppContext';
import { useLanguage } from '../../../../../../../src/languages/LanguageContext';
import { MenuT } from '../../../../../../../src/languages/translation/app/menu/ua';
import { css, cx } from '../../../../../../../styled-system/css';
import { stack } from '../../../../../../../styled-system/recipes';
import { useMenuContext } from '../../context/Context';
import Categories from './Categories';
import SubCategories from './subCategories/SubCategories';

const SelectMainCategories = dynamic(
  () => import('./mainCategories/SelectMainCategories')
);

export default function Select({ t }: { t: MenuT }) {
  const appCtx = useAppContext();
  const menuCtx = useMenuContext();
  const { t: commonT } = useLanguage();
  const [showMainCategories, setShowMainCategories] = useState(false);
  // const categories = appCtx?.isDelivery
  //   ? appCtx?.categories.value.filter((cat) => !cat.delivery)
  //   : appCtx?.categories.value;

  return (
    <div
      id='categories-selector'
      className={cx(
        stack({ rGap: 'unit' }),
        css({
          padding: '{spacing.side.v} 0',
          // top: '-1',
          // position: 'sticky',
          backgroundColor: 'white',
          //   // zIndex: '5',
          // sm: {
          // display: 'none',
          // },
        })
      )}
    >
      <select
        aria-label={commonT.aria.categorySelect}
        className={css({
          width: '100%',
        })}
        value={menuCtx?.appSearchParams?.cat1}
        onChange={() => null}
        onClick={(e) => {
          e.preventDefault();
          e.currentTarget.blur();
          setShowMainCategories(true);
        }}
      >
        <Categories categories={appCtx?.categories.value ?? []} />
        {/* <Categories categories={categories ?? []} /> */}
      </select>
      <SubCategories />

      {showMainCategories && (
        <SelectMainCategories
          open={showMainCategories}
          onSelect={() => setShowMainCategories(false)}
          categories={appCtx?.categories.value ?? []}
          t={t}
        />
      )}
    </div>
  );
}
