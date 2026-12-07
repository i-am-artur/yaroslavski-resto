'use client';
import { cx } from '@repo/shared/styled-system/css';
import { useOrderingContext } from '../../../../../src/app/context/AppContext';
import CallService from '../../../../../src/ui/buttons/CallService';
import ModeSwitch from '../../../../../src/ui/buttons/ModeSwitch';
import TableSessionNotice from '../../../../../src/ui/TableSessionNotice';
import { stack } from '../../../../../styled-system/recipes';
import ShowBasket from '../_components/products/_product/ShowBasket';
import { css } from '../../../../../styled-system/css';
import LanguageSelect from '../../../../../src/languages/components/LanguageSelect';

export default function Options() {
  const { mode, canOrder } = useOrderingContext();

  const curDate = new Date();
  // check if date is between 20/12 and 02/01
  const isChristmas = curDate.getMonth() === 0 && curDate.getDate() <= 2;

  return (
    <div
      className={css({
        padding: '{spacing.unit.v} 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        rowGap: 'unit.v',
      })}
    >
      <ModeSwitch />
      <div className={css({ display: 'flex', alignItems: 'center', width: '100%' })}>
        <div
          className={cx(
            stack({ dir: 'row', cGap: 'unit' }),
            css({
              flex: 1,
              flexWrap: 'nowrap',
              alignItems: 'stretch',
              '& > *': { flex: '1 1 0', width: 'auto !important' },
            })
          )}
        >
          {/* Waiter call and basket share one line 50/50, also on phones. */}
          <CallService />
          {canOrder && !(isChristmas && mode === 'delivery') && <ShowBasket />}
        </div>
        <div
          className={css({
            display: 'none',
            marginLeft: 'unit',
            sm: { display: 'block' },
          })}
        >
          <LanguageSelect />
        </div>
      </div>
      <TableSessionNotice />
    </div>
  );
}
