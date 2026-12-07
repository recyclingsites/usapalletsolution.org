import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Services | Buying, Selling, Recycling and Repair Nationwide',
  description: 'Request pallet buying, selling, recycling, repair, delivery or disposal across the United States. We take requests from across the US; availability depends on current inventory and your location.',
  alternates: { canonical: '/services/' },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
