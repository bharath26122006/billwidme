import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products, { categories } from '@/data/products'
import { useCart } from '@/context/cart'
import { ShoppingCart, Plus, Minus, Search } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: POSIndex,
})

function POSIndex() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const { addItem, removeItem, items, updateQuantity } = useCart()

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch =
      search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const getQty = (id: number) => items.find((i) => i.product.id === id)?.quantity ?? 0

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:border-indigo-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No products found.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => {
            const qty = getQty(product.id)
            return (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-36 object-cover bg-gray-100"
                />
                <div className="p-3 flex flex-col flex-1">
                  <span className="text-xs text-indigo-600 font-medium mb-0.5">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{product.sku}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-base font-bold text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                    {qty === 0 ? (
                      <button
                        onClick={() => addItem(product)}
                        className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg transition"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateQuantity(product.id, qty - 1)}
                          className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">{qty}</span>
                        <button
                          onClick={() => addItem(product)}
                          className="w-6 h-6 rounded-md bg-indigo-100 hover:bg-indigo-200 text-indigo-700 flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
