import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

function SkeletonCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] animate-pulse">
      <div className="aspect-square bg-white/[0.04]" />
      <div className="flex flex-col gap-3 p-4">
        <div className="h-3 w-16 rounded-full bg-white/[0.06]" />
        <div className="h-4 w-3/4 rounded-full bg-white/[0.06]" />
        <div className="h-3 w-20 rounded-full bg-white/[0.06]" />
        <div className="h-5 w-16 rounded-full bg-white/[0.08]" />
      </div>
    </div>
  );
}

export default function ProductListPage() {
  const { products, loading, error, pagination, setPage } = useProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Discover{' '}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            Products
          </span>
        </h1>
        <p className="mt-2 text-sm text-white/40 sm:text-base">
          Explore our curated collection of premium products
        </p>
      </div>

      {/* Error State */}
      {error && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-rose-500/20 bg-rose-500/[0.06] p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10">
            <svg className="h-7 w-7 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <div>
            <p className="text-lg font-semibold text-rose-300">Something went wrong</p>
            <p className="mt-1 text-sm text-rose-300/60">{error}</p>
          </div>
          <button
            onClick={() => setPage(1)}
            className="mt-2 rounded-xl bg-rose-500/20 px-5 py-2.5 text-sm font-semibold text-rose-300 transition-all hover:bg-rose-500/30"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Grid */}
      {!error && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:gap-5">
          {loading
            ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
            : products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      )}

      {/* Pagination */}
      {!error && !loading && (
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p: number) => Math.max(1, p - 1))}
            disabled={!pagination.hasPrev}
            className="group flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/70 transition-all hover:border-white/[0.15] hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.08] disabled:hover:bg-white/[0.04]"
          >
            <svg className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Previous
          </button>

          <div className="flex items-center gap-1.5 px-3">
            <span className="text-sm font-bold text-white">{pagination.page}</span>
            <span className="text-sm text-white/30">/</span>
            <span className="text-sm text-white/40">{pagination.totalPages}</span>
          </div>

          <button
            onClick={() => setPage((p: number) => p + 1)}
            disabled={!pagination.hasNext}
            className="group flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/70 transition-all hover:border-white/[0.15] hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.08] disabled:hover:bg-white/[0.04]"
          >
            Next
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
