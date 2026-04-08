import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const SaleItemSchema = z.object({
  productId: z.number(),
  name: z.string(),
  price: z.number(),
  quantity: z.number(),
})

const SaleSchema = z.object({
  id: z.string(),
  items: z.array(SaleItemSchema),
  subtotal: z.number(),
  tax: z.number(),
  total: z.number(),
  paymentMethod: z.string(),
  timestamp: z.string(),
})

export type SaleItem = z.infer<typeof SaleItemSchema>
export type Sale = z.infer<typeof SaleSchema>

async function getBlobs() {
  const { getStore } = await import('@netlify/blobs')
  return getStore('sales')
}

export const recordSale = createServerFn({ method: 'POST' })
  .inputValidator(SaleSchema)
  .handler(async ({ data }) => {
    const store = await getBlobs()
    await store.setJSON(data.id, data)
    return { success: true, id: data.id }
  })

export const getSales = createServerFn({ method: 'GET' }).handler(async () => {
  const store = await getBlobs()
  const { blobs } = await store.list()
  const sales: Sale[] = await Promise.all(
    blobs.map(async (blob) => store.get(blob.key, { type: 'json' }) as Promise<Sale>),
  )
  return sales.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )
})

export const getSaleById = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const store = await getBlobs()
    const sale = await store.get(data.id, { type: 'json' })
    return sale as Sale | null
  })
