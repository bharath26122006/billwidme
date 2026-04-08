import { createFileRoute, Link } from '@tanstack/react-router'
import { getSales } from '@/lib/sales'
import type { Sale } from '@/lib/sales'
import { BarChart2, TrendingUp, DollarSign, ShoppingCart, Receipt } from 'lucide-react'

export const Route = createFileRoute('/sales')({
  loader: async () => getSales(),
  component: SalesPage,
})

function stat(label: string, value: string, Icon: React.FC<{ className?: string }>, color: string) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
      <div className={`${color} p-3 rounded-xl`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-xl font-bold text-gray-900 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

function SalesPage() {
  const sales = Route.useLoaderData() as Sale[]

  const totalRevenue = sales.reduce((s, sale) => s + sale.total, 0)
  const totalTax = sales.reduce((s, sale) => s + sale.tax, 0)
  const totalItems = sales.reduce(
    (s, sale) => s + sale.items.reduce((a, i) => a + i.quantity, 0),
    0,
  )

  // Best sellers
  const productMap: Record<string, { name: string; qty: number; revenue: number }> = {}
  for (const sale of sales) {
    for (const item of sale.items) {
      if (!productMap[item.name]) {
        productMap[item.name] = { name: item.name, qty: 0, revenue: 0 }
      }
      productMap[item.name].qty += item.quantity
      productMap[item.name].revenue += item.price * item.quantity
    }
  }
  const topProducts = Object.values(productMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-indigo-600" />
          <h1 className="text-xl font-bold text-gray-900">Sales Dashboard</h1>
        </div>
        <Link
          to="/"
          className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          + New Sale
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stat('Total Revenue', `$${totalRevenue.toFixed(2)}`, DollarSign, 'bg-indigo-500')}
        {stat('Total Sales', sales.length.toString(), Receipt, 'bg-green-500')}
        {stat('Items Sold', totalItems.toString(), ShoppingCart, 'bg-orange-500')}
        {stat('Tax Collected', `$${totalTax.toFixed(2)}`, TrendingUp, 'bg-purple-500')}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent transactions */}
        <div className="lg:col-span-2">
          <h2 className="text-base font-bold text-gray-900 mb-3">Recent Transactions</h2>
          {sales.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
              No sales recorded yet. Start selling!
            </div>
          ) : (
            <div className="space-y-2">
              {sales.slice(0, 20).map((sale) => (
                <Link
                  key={sale.id}
                  to="/invoice/$invoiceId"
                  params={{ invoiceId: sale.id }}
                  className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between hover:border-indigo-300 transition group"
                >
                  <div>
                    <p className="text-xs font-mono text-gray-500">{sale.id}</p>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                      {sale.items.map((i) => i.name).join(', ').slice(0, 60)}
                      {sale.items.map((i) => i.name).join(', ').length > 60 ? '…' : ''}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {new Date(sale.timestamp).toLocaleString()} · {sale.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <p className="font-bold text-gray-900">${sale.total.toFixed(2)}</p>
                    <p className="text-xs text-indigo-600 group-hover:underline">View →</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Top products */}
        <div>
          <h2 className="text-base font-bold text-gray-900 mb-3">Top Products</h2>
          {topProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
              No data yet.
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
              {topProducts.map((p, i) => (
                <div key={p.name} className="flex items-center gap-3 p-3">
                  <span className="w-6 h-6 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.qty} sold</p>
                  </div>
                  <p className="text-sm font-bold text-gray-900">${p.revenue.toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
