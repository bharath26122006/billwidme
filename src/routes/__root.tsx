import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import { CartProvider } from '@/context/cart'
import { Header } from '@/components/Header'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'billwidme — Point of Sale' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-50 min-h-screen">
        <CartProvider>
          <Header />
          <main>{children}</main>
        </CartProvider>
        <Scripts />
      </body>
    </html>
  )
}
