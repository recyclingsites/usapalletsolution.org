import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact USA Pallet Solution | Free Pallet Quote Request',
  description: 'Send a free, no-obligation pallet quote request. We take requests from across the US; availability depends on current inventory and your location.',
  alternates: { canonical: '/contact/' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
