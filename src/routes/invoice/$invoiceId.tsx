import { createFileRoute, Link } from '@tanstack/react-router'
import { getSaleById } from '@/lib/sales'
import { CheckCircle, Printer, ArrowLeft, BarChart2 } from 'lucide-react'

export const Route = createFileRoute('/invoice/$invoiceId')({
  loader: async ({ params }) => {
    const sale = await getSaleById({ data: { id: params.invoiceId } })
    if (!sale) throw new Error('Invoice not found')
    return sale
  },
  component: InvoicePage,
})

function InvoicePage() {
  const sale = Route.useLoaderData()

  const date = new Date(sale.timestamp)
  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Actions bar */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-indigo-600">
          <ArrowLeft className="w-4 h-4" />
          Back to POS
        </Link>
        <div className="flex gap-2">
          <Link
            to="/sales"
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-indigo-600"
          >
            <BarChart2 className="w-4 h-4" />
            Sales Dashboard
          </Link>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 bg-indigo-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* Invoice */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-indigo-700">billwidme</h1>
            <p className="text-xs text-gray-500 mt-0.5">Point of Sale</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 justify-end mb-1">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-green-600 font-semibold text-sm">Payment Complete</span>
            </div>
            <p className="text-xs text-gray-500">{formattedDate} at {formattedTime}</p>
          </div>
        </div>

        {/* Invoice meta */}
        <div className="border-t border-b border-gray-100 py-4 mb-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">Invoice ID</p>
            <p className="font-mono font-semibold text-gray-800 mt-0.5">{sale.id}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">Payment Method</p>
            <p className="font-semibold text-gray-800 mt-0.5">{sale.paymentMethod}</p>
          </div>
        </div>

        {/* Line items */}
        <table className="w-full text-sm mb-6">
          <thead>
            <tr className="text-xs font-medium text-gray-500 uppercase tracking-wide border-b border-gray-100">
              <th className="text-left pb-2">Item</th>
              <th className="text-center pb-2">Qty</th>
              <th className="text-right pb-2">Unit Price</th>
              <th className="text-right pb-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {sale.items.map((item) => (
              <tr key={item.productId} className="border-b border-gray-50">
                <td className="py-2.5 font-medium text-gray-800">{item.name}</td>
                <td className="py-2.5 text-center text-gray-600">{item.quantity}</td>
                <td className="py-2.5 text-right text-gray-600">${item.price.toFixed(2)}</td>
                <td className="py-2.5 text-right font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>${sale.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax (8%)</span>
            <span>${sale.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-200 pt-2 mt-2">
            <span>Total Paid</span>
            <span>${sale.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
          <p>Thank you for your business — billwidme POS</p>
        </div>
      </div>
    </div>
  )
}
