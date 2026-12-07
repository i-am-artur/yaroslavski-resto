'use client';
import { cx } from '@repo/shared/styled-system/css';
import CallService from '../../../../../src/ui/buttons/CallService';
import ModeSwitch from '../../../../../src/ui/buttons/ModeSwitch';
import TableSessionNotice from '../../../../../src/ui/TableSessionNotice';
import { stack } from '../../../../../styled-system/recipes';
import { css } from '../../../../../styled-system/css';

export default function Options() {
  return (
    <div
      className={css({
        margin: '{spacing.unit.v} 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        rowGap: 'unit.v',
      })}
    >
      <ModeSwitch />
      <div
        className={cx(
          stack({ dir: 'row', cGap: 'unit' }),
          css({ flexWrap: 'wrap', rowGap: 'unit.v', justifyContent: 'flex-end' })
        )}
      >
        <CallService />
      </div>
      <TableSessionNotice />
    </div>
  );
}
