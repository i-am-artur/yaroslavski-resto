'use client';
import { faBell, faHourglassStart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useOrderingContext } from '../../app/context/AppContext';
import { useLanguage } from '../../languages/LanguageContext';
import { telegramMessage } from '../../services/service';
import { css, cx } from '../../../styled-system/css';
import { button } from '../../../styled-system/recipes';
import { useState } from 'react';

export default function CallService() {
  const { canCallWaiter, tableSession, assertTableValid } = useOrderingContext();
  const { t } = useLanguage();
  const [isCallServiceEnabled, setIsCallServiceEnabled] = useState(true);

  return (
    canCallWaiter && (
      <button
        disabled={!isCallServiceEnabled}
        onClick={() => {
          // An expired session hides this button and shows the notice instead.
          if (!assertTableValid()) return;
          setIsCallServiceEnabled(false);
          telegramMessage(`Вызов: Стол ${tableSession?.name}`);

          setTimeout(() => {
            setIsCallServiceEnabled(true);
          }, 5000);
        }}
        className={cx(
          button({
            variant: 'solid',
            color: isCallServiceEnabled ? 'primary' : 'secondary',
          }),
          css({ width: 'fit-content', whiteSpace: 'nowrap' })
        )}
      >
        <FontAwesomeIcon icon={faBell} />
        {t.callService.callWaiter}
        {!isCallServiceEnabled && <FontAwesomeIcon icon={faHourglassStart} spin={true} />}
      </button>
    )
  );
}
