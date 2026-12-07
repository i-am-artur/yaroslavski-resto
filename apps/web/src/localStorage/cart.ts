import { OrderingMode } from './orderingMode';

export const CART_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const lsCartKeys: Record<OrderingMode, string> = {
  'eat-in': 'qrCartItems',
  delivery: 'deliveryCartItems',
};

export function lsSaveCart(mode: OrderingMode, cartItems: any[]) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(
      lsCartKeys[mode],
      JSON.stringify({ cartItems, time: new Date().getTime() })
    );
  }
}

export function lsGetCart(mode: OrderingMode): any[] {
  if (typeof window !== 'undefined') {
    try {
      const cart = JSON.parse(window.localStorage.getItem(lsCartKeys[mode]) ?? 'null');
      const isLongTime = new Date().getTime() - cart?.time > CART_MAX_AGE_MS;
      if (!isLongTime && Array.isArray(cart?.cartItems)) return cart.cartItems;
    } catch {
      // A corrupt entry is treated as missing.
    }
  }

  return [];
}

export function lsDeleteCart(mode: OrderingMode) {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(lsCartKeys[mode]);
  }
}
