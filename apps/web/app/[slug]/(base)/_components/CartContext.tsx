'use client';
import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useOrderingContext } from '../../../../src/app/context/AppContext';
import { lsGetCart, lsSaveCart } from '../../../../src/localStorage/cart';
import { OrderingMode } from '../../../../src/localStorage/orderingMode';

interface ICart {
  cartItems: any[];
}

interface ICartActions {
  setCartItems: Dispatch<SetStateAction<any[]>>;
}
const cartContext = createContext({} as ICart);
const cartDispatchContext = createContext({} as ICartActions);

export function useCart() {
  return useContext(cartContext);
}

export function useCartDispatch() {
  return useContext(cartDispatchContext);
}

// Eat-in and delivery keep separate carts; only the active mode's cart is exposed.
export default function CartContext(props: { children: ReactNode | ReactNode[] }) {
  const { mode, tableSession } = useOrderingContext();
  const [carts, setCarts] = useState<Record<OrderingMode, any[]>>({
    'eat-in': [],
    delivery: [],
  });

  // Reload when the table session changes too: ending it empties the eat-in cart in storage.
  useEffect(() => {
    setCarts({ 'eat-in': lsGetCart('eat-in'), delivery: lsGetCart('delivery') });
  }, [mode, tableSession]);

  const setCartItems: Dispatch<SetStateAction<any[]>> = useCallback(
    (value) => {
      setCarts((pre) => {
        const cartItems = typeof value === 'function' ? value(pre[mode]) : value;
        lsSaveCart(mode, cartItems);
        return { ...pre, [mode]: cartItems };
      });
    },
    [mode]
  );

  return (
    <cartContext.Provider value={{ cartItems: carts[mode] }}>
      <cartDispatchContext.Provider value={{ setCartItems }}>
        {props.children}
      </cartDispatchContext.Provider>
    </cartContext.Provider>
  );
}
