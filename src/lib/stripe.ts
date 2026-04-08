import { createServerFn } from '@tanstack/react-start'
import products from '@/data/products'

export const getStripeEnabled = createServerFn({ method: 'GET' }).handler(
  () => !!process.env.STRIPE_SECRET_KEY,
)

export const createCheckoutSession = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: { cartItems: Array<{ id: number; qty: number }>; saleId: string }) => data,
  )
  .handler(async ({ data }) => {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('Stripe is not configured')
    }
    const { default: Stripe } = await import('stripe')
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const lineItems = data.cartItems.flatMap(({ id, qty }) => {
      const product = products.find((p) => p.id === id)
      if (!product) return []
      return [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.name,
              description: product.shortDescription,
            },
            unit_amount: Math.round(product.price * 100),
          },
          quantity: qty,
        },
      ]
    })

    if (lineItems.length === 0) throw new Error('No valid products in cart')

    const baseUrl = process.env.SITE_URL ?? 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${baseUrl}/invoice/${data.saleId}`,
      cancel_url: `${baseUrl}/cart`,
    })

    return session.url
  })
