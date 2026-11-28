import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Transportation | Pickup and Delivery Nationwide',
  description: 'Need pallets moved? Send a free, no-obligation quote request for pickup or delivery and we pass it to our team. Availability depends on current inventory and your location.',
  alternates: { canonical: '/services/transportation/' },
}

export default function TransportationLayout({ children }: { children: React.ReactNode }) {
  return children
}
