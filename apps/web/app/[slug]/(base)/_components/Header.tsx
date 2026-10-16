'use client';
import { cx } from '@repo/shared/styled-system/css';
import { ReactNode } from 'react';
import Logo from '../../../../src/app/logo/Logo';
import LanguageSelect from '../../../../src/languages/components/LanguageSelect';
import { css } from '../../../../styled-system/css';
import { stack } from '../../../../styled-system/recipes';

export default function Header({ children }: { children?: ReactNode }) {
  return (
    <>
      <header
        className={cx(
          stack({ dir: 'column' }),
          css({
            justifyContent: 'space-between',
            sm: { flexDirection: 'row', alignItems: 'flex-end', paddingRight: 'side.h' },
          })
        )}
      >
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            columnGap: 'item.h',
            justifyContent: 'space-between',
          })}
        >
          <Logo className={css({ maxWidth: 200 })} />
          <div className={css({ sm: { visibility: 'hidden' } })}>
            <LanguageSelect />
          </div>
        </div>
        {/* {appCtx?.table && (
        <div
          className={cx(
            stack({ dir: 'row', cGap: 'unit' }),
            css({ margin: '{spacing.unit.v} 0' })
          )}
        >
          <CallService />
          <ShowBasket />
        </div>
      )} */}
        {children}
      </header>
    </>
  );
}
