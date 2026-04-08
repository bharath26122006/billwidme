import { Link } from '@tanstack/react-router'
import { useCart } from '@/context/cart'
import { ShoppingCart, BarChart2, Store } from 'lucide-react'

export function Header() {
  const { itemCount } = useCart()

  return (
    <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <Store className="w-5 h-5" />
          billwidme
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            to="/sales"
            className="flex items-center gap-1 text-sm opacity-90 hover:opacity-100"
          >
            <BarChart2 className="w-4 h-4" />
            <span className="hidden sm:inline">Sales</span>
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center gap-1 bg-white text-indigo-700 font-semibold text-sm px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}
