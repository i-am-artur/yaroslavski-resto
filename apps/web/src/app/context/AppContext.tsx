'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  isTableSessionValid,
  lsGetTableSession,
  lsSaveTableSession,
  TableSession,
} from '../../localStorage/table';
import {
  lsDeleteLegacyIsDelivery,
  lsGetOrderingMode,
  lsSaveOrderingMode,
  OrderingMode,
} from '../../localStorage/orderingMode';
import { lsDeleteCart } from '../../localStorage/cart';
import useCategories, { Categories } from '../hooks/useCategories';

export type IAppContext = {
  mode: OrderingMode;
  tableSession: TableSession | null;
  // Refreshed by a timer while a table session exists, so expiry shows without a reload.
  now: number;
  tableExpired: boolean;
  categories: { value: Categories['value']; loading: Categories['loading'] };
};

interface IAppContextDispatch {
  setMode: (mode: OrderingMode) => void;
  startTableSession: (table: { id: number; name: string }) => void;
  endTableSession: (expired?: boolean) => void;
  setCategories: Categories['setValue'];
}

const appContext = createContext<IAppContext | null>(null);
const appContextDispatch = createContext<IAppContextDispatch | null>(null);

export const useAppContext = () => useContext(appContext);
export const useAppContextDispatch = () => useContext(appContextDispatch);

const CLOCK_INTERVAL_MS = 30 * 1000;

export default function AppContext({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [mode, setModeState] = useState<OrderingMode>('eat-in');
  const [tableSession, setTableSession] = useState<TableSession | null>(null);
  const [now, setNow] = useState(() => new Date().getTime());
  const [tableExpired, setTableExpired] = useState(false);
  const categories = useCategories();

  const setMode = useCallback((newMode: OrderingMode) => {
    setModeState(newMode);
    lsSaveOrderingMode(newMode);
  }, []);

  const startTableSession = useCallback((table: { id: number; name: string }) => {
    // A different table means the previous guest's eat-in cart does not apply.
    if (lsGetTableSession()?.id !== table.id) lsDeleteCart('eat-in');
    const session = { ...table, scannedAt: new Date().getTime() };
    setTableSession(session);
    setTableExpired(false);
    setNow(session.scannedAt);
    lsSaveTableSession(session);
  }, []);

  const endTableSession = useCallback((expired = false) => {
    if (lsGetTableSession()) lsDeleteCart('eat-in');
    setTableSession(null);
    setTableExpired(expired);
    lsSaveTableSession(null);
  }, []);

  useEffect(() => {
    lsDeleteLegacyIsDelivery();
    setModeState(lsGetOrderingMode());

    const lsTableSession = lsGetTableSession();
    if (isTableSessionValid(lsTableSession, new Date().getTime())) {
      setTableSession(lsTableSession);
    } else if (lsTableSession) {
      endTableSession(true);
    }
  }, [endTableSession]);

  useEffect(() => {
    if (!tableSession) return;

    const tick = () => setNow(new Date().getTime());
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') tick();
    };
    const interval = setInterval(tick, CLOCK_INTERVAL_MS);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [tableSession]);

  useEffect(() => {
    if (tableSession && !isTableSessionValid(tableSession, now)) endTableSession(true);
  }, [now, tableSession, endTableSession]);

  return (
    <appContext.Provider
      value={{
        mode,
        tableSession,
        now,
        tableExpired,
        categories: {
          value: categories.value.filter((cat) =>
            mode === 'delivery' ? cat.delivery : true
          ),
          loading: categories.loading,
        },
      }}
    >
      <appContextDispatch.Provider
        value={{
          setMode,
          startTableSession,
          endTableSession,
          setCategories: categories.setValue,
        }}
      >
        {children}
      </appContextDispatch.Provider>
    </appContext.Provider>
  );
}

// Everything the UI may do is derived here, so components never recombine raw state.
export function useOrderingContext() {
  const appCtx = useAppContext();
  const appCtxDispatch = useAppContextDispatch();
  const mode = appCtx?.mode ?? 'eat-in';
  const tableSession = appCtx?.tableSession ?? null;
  const isTableValid = isTableSessionValid(tableSession, appCtx?.now ?? 0);

  return {
    mode,
    tableSession,
    isTableValid,
    tableExpired: appCtx?.tableExpired ?? false,
    canOrder: mode === 'delivery' || isTableValid,
    canCallWaiter: mode === 'eat-in' && isTableValid,
    prices: (product: any): any[] =>
      (mode === 'delivery' ? product.price.delivery : product.price.qr) ?? [],
    // Checked against the real clock right before anything is sent to staff.
    assertTableValid: () => {
      if (isTableSessionValid(tableSession, new Date().getTime())) return true;
      appCtxDispatch?.endTableSession(true);
      return false;
    },
  };
}
