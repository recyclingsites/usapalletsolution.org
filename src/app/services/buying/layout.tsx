import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Buying | Sell Used Pallets to Our Team',
  description: 'Have used or surplus pallets? Send a free, no-obligation quote request and our team may buy them. Availability depends on current inventory and your location.',
  alternates: { canonical: '/services/buying/' },
}

export default function BuyingLayout({ children }: { children: React.ReactNode }) {
  return children
}
