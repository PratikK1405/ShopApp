export interface CartItemType {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  qty: number;
  stock: number;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItemType }
  | { type: 'REMOVE_ITEM'; payload: { id: number } }
  | { type: 'UPDATE_QTY'; payload: { id: number; delta: number } }
  | { type: 'CLEAR_CART' };

export function cartReducer(state: CartItemType[], action: CartAction): CartItemType[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: Math.min(item.qty + action.payload.qty, item.stock) }
            : item
        );
      }
      return [...state, { ...action.payload }];
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload.id);
    case 'UPDATE_QTY': {
      return state
        .map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + action.payload.delta }
            : item
        )
        .filter((item) => item.qty > 0);
    }
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
}
