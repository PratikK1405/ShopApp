import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../hooks/useCart';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { product, loading, error } = useProduct(id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="mb-6 h-4 w-32 rounded-full bg-white/[0.06]" />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="aspect-square rounded-2xl bg-white/[0.04]" />
            <div className="flex flex-col gap-4">
              <div className="h-8 w-3/4 rounded-full bg-white/[0.06]" />
              <div className="h-4 w-1/2 rounded-full bg-white/[0.04]" />
              <div className="h-6 w-24 rounded-full bg-white/[0.08]" />
              <div className="mt-4 space-y-2">
                <div className="h-3 w-full rounded-full bg-white/[0.04]" />
                <div className="h-3 w-5/6 rounded-full bg-white/[0.04]" />
                <div className="h-3 w-2/3 rounded-full bg-white/[0.04]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-rose-500/20 bg-rose-500/[0.06] p-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10">
            <svg className="h-7 w-7 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-rose-300">{error || 'Product not found'}</p>
          <Link to="/" className="mt-2 rounded-xl bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/[0.10]">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const originalPrice = +(product.price / (1 - product.discountPercentage / 100)).toFixed(2);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      qty,
      stock: product.stock,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-sm">
        <Link to="/" className="text-white/40 transition-colors hover:text-white/70">Products</Link>
        <svg className="h-3.5 w-3.5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <span className="truncate text-white/70">{product.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03]">
            <img
              src={images[activeImage]}
              alt={product.title}
              className="h-full w-full object-cover transition-all duration-500"
            />
            {product.discountPercentage > 5 && (
              <div className="absolute left-4 top-4 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 px-3 py-1 text-xs font-bold text-white shadow-lg shadow-rose-500/25">
                -{Math.round(product.discountPercentage)}% OFF
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 sm:h-20 sm:w-20 ${
                    activeImage === i
                      ? 'border-violet-500 shadow-lg shadow-violet-500/20'
                      : 'border-white/[0.06] opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white/40">
              {product.category}
            </span>
            {product.brand && (
              <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-violet-400">
                {product.brand}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${i < Math.round(product.rating) ? 'text-amber-400' : 'text-white/10'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-medium text-white/50">{product.rating.toFixed(1)}</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-white">${product.price.toFixed(2)}</span>
            {product.discountPercentage > 5 && (
              <span className="text-lg text-white/30 line-through">${originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-white/50">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
              <p className="text-[11px] font-medium uppercase tracking-wider text-white/30">Stock</p>
              <p className={`mt-1 text-sm font-semibold ${product.stock > 10 ? 'text-emerald-400' : product.stock > 0 ? 'text-amber-400' : 'text-rose-400'}`}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </p>
            </div>
            {product.warrantyInformation && (
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                <p className="text-[11px] font-medium uppercase tracking-wider text-white/30">Warranty</p>
                <p className="mt-1 text-sm font-semibold text-white/70">{product.warrantyInformation}</p>
              </div>
            )}
            {product.shippingInformation && (
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                <p className="text-[11px] font-medium uppercase tracking-wider text-white/30">Shipping</p>
                <p className="mt-1 text-sm font-semibold text-white/70">{product.shippingInformation}</p>
              </div>
            )}
            {product.returnPolicy && (
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                <p className="text-[11px] font-medium uppercase tracking-wider text-white/30">Returns</p>
                <p className="mt-1 text-sm font-semibold text-white/70">{product.returnPolicy}</p>
              </div>
            )}
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-white/40">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex items-center gap-3">
            <div className="inline-flex items-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-12 w-12 items-center justify-center rounded-l-xl text-white/60 transition-all hover:bg-white/[0.08] hover:text-white active:scale-90"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                </svg>
              </button>
              <span className="flex h-12 min-w-[3rem] items-center justify-center border-x border-white/[0.08] text-sm font-semibold text-white tabular-nums">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="flex h-12 w-12 items-center justify-center rounded-r-xl text-white/60 transition-all hover:bg-white/[0.08] hover:text-white active:scale-90"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex h-12 flex-1 items-center justify-center gap-2.5 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 ${
                addedToCart
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40'
              }`}
            >
              {addedToCart ? (
                <>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Added to Cart!
                </>
              ) : (
                <>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  Add to Cart — ${(product.price * qty).toFixed(2)}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
