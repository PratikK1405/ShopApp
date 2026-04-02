interface QuantityControlProps {
  qty: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const QuantityControl=({ qty, onIncrement, onDecrement }: QuantityControlProps) => {
  return (
    <div className="inline-flex items-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
      <button
        onClick={onDecrement}
        className="flex h-9 w-9 items-center justify-center rounded-l-xl text-white/60 transition-all hover:bg-white/[0.08] hover:text-white active:scale-90"
        aria-label="Decrease quantity"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
        </svg>
      </button>
      <span className="flex h-9 min-w-[2.5rem] items-center justify-center border-x border-white/[0.08] text-sm font-semibold text-white tabular-nums">
        {qty}
      </span>
      <button
        onClick={onIncrement}
        className="flex h-9 w-9 items-center justify-center rounded-r-xl text-white/60 transition-all hover:bg-white/[0.08] hover:text-white active:scale-90"
        aria-label="Increase quantity"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </button>
    </div>
  );
}

export default QuantityControl;