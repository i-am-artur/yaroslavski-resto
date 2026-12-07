'use client';
import { faMotorcycle, faUtensils } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useAppContextDispatch, useOrderingContext } from '../../app/context/AppContext';
import { useLanguage } from '../../languages/LanguageContext';
import { OrderingMode } from '../../localStorage/orderingMode';
import { css, cx } from '../../../styled-system/css';
import { button } from '../../../styled-system/recipes';

export default function ModeSwitch() {
  const { mode } = useOrderingContext();
  const appCtxDispatch = useAppContextDispatch();
  const { t } = useLanguage();

  const options: { mode: OrderingMode; label: string; icon: typeof faUtensils }[] = [
    { mode: 'eat-in', label: t.modeSwitch.eatIn, icon: faUtensils },
    { mode: 'delivery', label: t.modeSwitch.delivery, icon: faMotorcycle },
  ];

  return (
    <div
      role='group'
      aria-label={t.modeSwitch.label}
      className={css({ display: 'flex', flexShrink: 0 })}
    >
      {options.map((option, index) => {
        const isActive = option.mode === mode;
        return (
          <button
            key={option.mode}
            aria-pressed={isActive}
            onClick={() => appCtxDispatch?.setMode(option.mode)}
            className={cx(
              button({ variant: isActive ? 'solid' : 'plain', color: 'primary' }),
              css({
                whiteSpace: 'nowrap',
                border: '1px solid',
                borderColor: 'primary',
                borderRadius: 0,
                ...(index === 0
                  ? { borderTopLeftRadius: 'std', borderBottomLeftRadius: 'std' }
                  : { borderTopRightRadius: 'std', borderBottomRightRadius: 'std' }),
              })
            )}
          >
            <FontAwesomeIcon icon={option.icon} />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
