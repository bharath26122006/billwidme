export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  sku: string
  stock: number
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Wireless Headphones',
    image: '/placeholder.png',
    description: 'Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and foldable design. Perfect for work and travel.',
    shortDescription: 'Over-ear ANC headphones with 30hr battery.',
    price: 89.99,
    category: 'Electronics',
    sku: 'EL-001',
    stock: 25,
  },
  {
    id: 2,
    name: 'USB-C Charging Hub',
    image: '/placeholder.png',
    description: '7-in-1 USB-C hub with HDMI 4K output, 3x USB 3.0 ports, SD/microSD card readers, and 100W Power Delivery pass-through.',
    shortDescription: '7-in-1 USB-C hub with HDMI and Power Delivery.',
    price: 49.99,
    category: 'Electronics',
    sku: 'EL-002',
    stock: 40,
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    image: '/placeholder.png',
    description: 'Compact TKL mechanical keyboard with Cherry MX switches, RGB backlighting, and USB-C connection. Ideal for productivity and gaming.',
    shortDescription: 'TKL mechanical keyboard with RGB.',
    price: 119.99,
    category: 'Electronics',
    sku: 'EL-003',
    stock: 15,
  },
  {
    id: 4,
    name: 'Artisan Coffee Blend',
    image: '/placeholder.png',
    description: 'Single-origin medium roast coffee beans sourced from Ethiopia. Notes of blueberry, dark chocolate, and citrus. 250g bag.',
    shortDescription: 'Ethiopian single-origin medium roast, 250g.',
    price: 18.99,
    category: 'Food & Beverage',
    sku: 'FB-001',
    stock: 100,
  },
  {
    id: 5,
    name: 'Herbal Tea Collection',
    image: '/placeholder.png',
    description: 'A curated collection of 60 herbal and wellness teas in 12 flavours. Includes chamomile, peppermint, ginger, and more. Individually wrapped bags.',
    shortDescription: '60-bag herbal tea assortment, 12 flavours.',
    price: 24.99,
    category: 'Food & Beverage',
    sku: 'FB-002',
    stock: 80,
  },
  {
    id: 6,
    name: 'Classic Cotton T-Shirt',
    image: '/placeholder.png',
    description: '100% organic cotton crew-neck T-shirt. Pre-shrunk, breathable fabric. Available in multiple colours. Machine washable.',
    shortDescription: 'Organic cotton crew-neck tee.',
    price: 29.99,
    category: 'Clothing',
    sku: 'CL-001',
    stock: 200,
  },
  {
    id: 7,
    name: 'Slim Fit Chinos',
    image: '/placeholder.png',
    description: 'Stretch-cotton blend slim fit chinos with a modern tapered cut. Wrinkle-resistant and suitable for casual or smart-casual wear.',
    shortDescription: 'Stretch-cotton slim fit chinos.',
    price: 59.99,
    category: 'Clothing',
    sku: 'CL-002',
    stock: 120,
  },
  {
    id: 8,
    name: 'Leather Wallet',
    image: '/placeholder.png',
    description: 'Genuine full-grain leather bi-fold wallet with 6 card slots, a bill compartment, and RFID blocking lining. Slim profile.',
    shortDescription: 'Full-grain leather RFID-blocking bi-fold.',
    price: 44.99,
    category: 'Accessories',
    sku: 'AC-001',
    stock: 60,
  },
  {
    id: 9,
    name: 'Stainless Water Bottle',
    image: '/placeholder.png',
    description: 'Double-wall vacuum insulated 500ml stainless steel water bottle. Keeps drinks cold 24hrs or hot 12hrs. BPA-free and leak-proof.',
    shortDescription: '500ml insulated stainless bottle.',
    price: 34.99,
    category: 'Accessories',
    sku: 'AC-002',
    stock: 75,
  },
  {
    id: 10,
    name: 'Notebook Set (3-pack)',
    image: '/placeholder.png',
    description: 'Set of 3 A5 hardcover notebooks with 160 pages of 90gsm dotted paper. Lay-flat binding, elastic closure, and bookmark ribbon.',
    shortDescription: '3x A5 hardcover dotted notebooks.',
    price: 19.99,
    category: 'Stationery',
    sku: 'ST-001',
    stock: 150,
  },
  {
    id: 11,
    name: 'Ballpoint Pen Set',
    image: '/placeholder.png',
    description: 'Set of 12 premium ballpoint pens in assorted colours with smooth-writing 1.0mm tips. Comfortable rubber grip.',
    shortDescription: '12-piece ballpoint pen assortment.',
    price: 12.99,
    category: 'Stationery',
    sku: 'ST-002',
    stock: 200,
  },
  {
    id: 12,
    name: 'Desk Organiser',
    image: '/placeholder.png',
    description: 'Bamboo desktop organiser with 5 compartments for pens, notes, scissors, and more. Eco-friendly and sturdy construction.',
    shortDescription: 'Bamboo 5-compartment desk organiser.',
    price: 27.99,
    category: 'Stationery',
    sku: 'ST-003',
    stock: 45,
  },
]

export const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

export default products
