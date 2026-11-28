import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Recycling | Request Recycling Nationwide',
  description: 'Send a free, no-obligation request for pallet recycling and reuse. We pass it to our team. Availability depends on current inventory and your location.',
  alternates: { canonical: '/services/recycling/' },
}

export default function RecyclingLayout({ children }: { children: React.ReactNode }) {
  return children
}
