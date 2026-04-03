import { Link, useLocation } from "react-router-dom";

export default function Navbar(){
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#0a0a0f]/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <img
            width="40"
            height="40"
            src="https://img.icons8.com/dusk/64/shop.png"
            alt="shop"
          />
          <span className="text-lg font-bold tracking-tight text-white">
            Shop
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              App
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          <Link
            to="/"
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              location.pathname === "/"
                ? "bg-white/10 text-white"
                : "text-white/50 hover:bg-white/[0.06] hover:text-white/80"
            }`}
          >
            Products
          </Link>
        </div>

        <Link
          to="/cart"
          className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] transition-all duration-200 hover:border-white/[0.15] hover:bg-white/[0.08]"
        >
          <svg
            className="h-5 w-5 text-white/70 transition-colors group-hover:text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </Link>
      </div>
    </nav>
  );
};
