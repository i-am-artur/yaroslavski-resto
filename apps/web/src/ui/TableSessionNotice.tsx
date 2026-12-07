'use client';
import { useOrderingContext } from '../app/context/AppContext';
import { useLanguage } from '../languages/LanguageContext';
import { css } from '../../styled-system/css';

// Tells the guest their 1h table session ran out and they need to scan the QR again.
export default function TableSessionNotice() {
  const { mode, tableExpired } = useOrderingContext();
  const { t } = useLanguage();

  if (mode !== 'eat-in' || !tableExpired) return null;

  return (
    <p
      role='status'
      className={css({
        fontSize: '14px',
        color: 'red',
        textAlign: 'right',
      })}
    >
      {t.tableSession.expired}
    </p>
  );
}
