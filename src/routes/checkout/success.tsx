import { Link, createFileRoute } from '@tanstack/react-router'
import { CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-5">
      <div className="rounded-2xl p-12 border bg-white text-center max-w-lg shadow-sm">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
        <p className="text-gray-500 mb-8">Your payment has been processed. Check the Sales Dashboard for your invoice.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/sales" className="inline-block px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
            View Sales
          </Link>
          <Link to="/" className="inline-block px-5 py-2.5 rounded-lg border font-semibold hover:bg-gray-50 transition">
            Back to POS
          </Link>
        </div>
      </div>
    </div>
  )
}
