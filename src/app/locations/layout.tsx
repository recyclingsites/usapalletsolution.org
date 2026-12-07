import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Locations | Pallet Quote Requests From Across the United States',
  description: 'Find your state and send a free, no-obligation pallet quote request. We take requests from across the US; availability depends on current inventory and your location.',
  alternates: { canonical: '/locations/' },
}

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return children
}
