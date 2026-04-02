import { useCallback, useMemo } from 'react';
import { useCartContext } from '../context/CartContext';
import type { CartItemType } from '../reducers/cartReducer';

export function useCart() {
  const { cart, dispatch } = useCartContext();

  const addItem = useCallback(
    (item: CartItemType) => dispatch({ type: 'ADD_ITEM', payload: item }),
    [dispatch]
  );

  const removeItem = useCallback(
    (id: number) => dispatch({ type: 'REMOVE_ITEM', payload: { id } }),
    [dispatch]
  );

  const updateQty = useCallback(
    (id: number, delta: number) =>
      dispatch({ type: 'UPDATE_QTY', payload: { id, delta } }),
    [dispatch]
  );

  const clearCart = useCallback(
    () => dispatch({ type: 'CLEAR_CART' }),
    [dispatch]
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  return { cart, addItem, removeItem, updateQty, clearCart, totalPrice, itemCount };
}
