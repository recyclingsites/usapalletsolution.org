import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Selling | Buy New and Used Pallets Nationwide',
  description: 'Need pallets? Send a free, no-obligation quote request for new or used pallets and we pass it to our team. Availability depends on current inventory and your location.',
  alternates: { canonical: '/services/selling/' },
}

export default function SellingLayout({ children }: { children: React.ReactNode }) {
  return children
}
