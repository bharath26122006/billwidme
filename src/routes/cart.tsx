import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { useCart } from '@/context/cart'
import { recordSale } from '@/lib/sales'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'
import { Trash2, Plus, Minus, ShoppingCart, CreditCard, Banknote } from 'lucide-react'
import { useEffect } from 'react'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, tax, total, itemCount } =
    useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState<'stripe' | 'cash' | null>(null)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const generateId = () =>
    `INV-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

  const handleCashPayment = async () => {
    setLoading('cash')
    setError(null)
    try {
      const id = generateId()
      await recordSale({
        data: {
          id,
          items: items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
          })),
          subtotal,
          tax,
          total,
          paymentMethod: 'Cash',
          timestamp: new Date().toISOString(),
        },
      })
      clearCart()
      navigate({ to: '/invoice/$invoiceId', params: { invoiceId: id } })
    } catch (e) {
      setError('Failed to record sale. Please try again.')
      setLoading(null)
    }
  }

  const handleStripePayment = async () => {
    setLoading('stripe')
    setError(null)
    try {
      // Record the sale first so we can show the invoice on return
      const id = generateId()
      await recordSale({
        data: {
          id,
          items: items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
          })),
          subtotal,
          tax,
          total,
          paymentMethod: 'Card',
          timestamp: new Date().toISOString(),
        },
      })
      const url = await createCheckoutSession({
        data: { cartItems: items.map((i) => ({ id: i.product.id, qty: i.quantity })), saleId: id },
      })
      if (url) {
        clearCart()
        window.location.href = url
      }
    } catch (e) {
      setError('Checkout failed. Please try again.')
      setLoading(null)
    }
  }

  if (itemCount === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add products from the catalog to get started.</p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cart items */}
      <div className="lg:col-span-2 space-y-3">
        <h1 className="text-xl font-bold text-gray-900 mb-4">
          Cart ({itemCount} item{itemCount !== 1 ? 's' : ''})
        </h1>
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 rounded-lg object-cover bg-gray-100 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-gray-900 truncate">{product.name}</p>
              <p className="text-xs text-gray-500">{product.sku}</p>
              <p className="text-sm font-bold text-indigo-700 mt-0.5">
                ${product.price.toFixed(2)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-8 text-center font-semibold text-sm">{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-7 h-7 rounded-md bg-indigo-100 hover:bg-indigo-200 text-indigo-700 flex items-center justify-center"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <div className="text-right min-w-16">
              <p className="font-bold text-sm">${(product.price * quantity).toFixed(2)}</p>
            </div>
            <button
              onClick={() => removeItem(product.id)}
              className="text-gray-400 hover:text-red-500 transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Order summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 h-fit sticky top-20">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm mb-4">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-gray-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {error && (
          <p className="text-red-500 text-xs mb-3 bg-red-50 p-2 rounded-lg">{error}</p>
        )}

        <div className="space-y-2">
          <button
            onClick={handleCashPayment}
            disabled={loading !== null}
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60 disabled:cursor-wait"
          >
            <Banknote className="w-4 h-4" />
            {loading === 'cash' ? 'Processing…' : 'Pay with Cash'}
          </button>

          {stripeEnabled && (
            <button
              onClick={handleStripePayment}
              disabled={loading !== null}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60 disabled:cursor-wait"
            >
              <CreditCard className="w-4 h-4" />
              {loading === 'stripe' ? 'Redirecting…' : 'Pay with Card'}
            </button>
          )}
        </div>

        <Link
          to="/"
          className="block text-center text-sm text-indigo-600 hover:underline mt-4"
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  )
}
