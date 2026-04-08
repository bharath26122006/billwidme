import { Link, createFileRoute } from '@tanstack/react-router'
import { XCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-5">
      <div className="rounded-2xl p-12 border bg-white text-center max-w-lg shadow-sm">
        <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Checkout Cancelled</h1>
        <p className="text-gray-500 mb-8">
          Your payment was cancelled. No charges were made.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/cart" className="inline-block px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
            Back to Cart
          </Link>
          <Link to="/" className="inline-block px-5 py-2.5 rounded-lg border font-semibold hover:bg-gray-50 transition">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}
