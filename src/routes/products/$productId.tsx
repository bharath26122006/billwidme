import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { useCart } from '@/context/cart'
import { ShoppingCart, Plus, Minus, ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find((product) => product.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const { addItem, updateQuantity, items } = useCart()
  const qty = items.find((i) => i.product.id === product.id)?.quantity ?? 0

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-indigo-600 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to catalog
      </Link>
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col md:flex-row gap-0">
        <div className="w-full md:w-1/2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 md:h-full object-cover bg-gray-100"
          />
        </div>
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <span className="text-xs text-indigo-600 font-semibold uppercase tracking-wide mb-1">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>
          <p className="text-xs text-gray-400 mb-4">SKU: {product.sku}</p>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {qty === 0 ? (
              <button
                onClick={() => addItem(product)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg transition"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(product.id, qty - 1)}
                  className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-lg font-bold">{qty}</span>
                <button
                  onClick={() => addItem(product)}
                  className="w-9 h-9 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-700 flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          {qty > 0 && (
            <Link
              to="/cart"
              className="mt-4 block text-center text-sm bg-green-50 text-green-700 font-semibold py-2 rounded-lg hover:bg-green-100 transition"
            >
              View Cart ({qty} item{qty !== 1 ? 's' : ''}) →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
