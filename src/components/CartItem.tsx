import { useCart } from '../hooks/useCart';
import QuantityControl from './QuantityControl';
import type { CartItemType } from '../reducers/cartReducer';
import { Link } from 'react-router-dom';

const CartItem=({ item }: { item: CartItemType }) => {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="group flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 transition-all duration-200 hover:border-white/[0.10] hover:bg-white/[0.05] sm:gap-5 sm:p-5">
      <Link
        to={`/product/${item.id}`}
        className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-white/[0.04] sm:h-24 sm:w-24"
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${item.id}`}
              className="line-clamp-1 text-sm font-semibold text-white/90 transition-colors hover:text-white sm:text-base"
            >
              {item.title}
            </Link>
            <p className="mt-0.5 text-xs text-white/30">
              ${item.price.toFixed(2)} each
            </p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-white/30 transition-all hover:bg-rose-500/10 hover:text-rose-400 active:scale-90"
            aria-label="Remove item"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <QuantityControl
            qty={item.qty}
            onIncrement={() => updateQty(item.id, 1)}
            onDecrement={() => updateQty(item.id, -1)}
          />
          <span className="text-base font-bold text-white sm:text-lg">
            ${(item.price * item.qty).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CartItem;