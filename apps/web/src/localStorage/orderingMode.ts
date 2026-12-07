export type OrderingMode = 'eat-in' | 'delivery';

export const lsOrderingModeKey = 'orderingMode';
const lsLegacyIsDeliveryKey = 'isDelivery';

export function lsSaveOrderingMode(mode: OrderingMode) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(lsOrderingModeKey, mode);
  }
}

export function lsGetOrderingMode(): OrderingMode {
  if (typeof window !== 'undefined') {
    const mode = window.localStorage.getItem(lsOrderingModeKey);
    if (mode === 'eat-in' || mode === 'delivery') return mode;
  }

  return 'eat-in';
}

export function lsDeleteLegacyIsDelivery() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(lsLegacyIsDeliveryKey);
  }
}
