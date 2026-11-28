import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Disposal | Request Removal Nationwide',
  description: 'Have broken or unwanted pallets to clear? Send a free, no-obligation disposal request and we pass it to our team. Availability depends on current inventory and your location.',
  alternates: { canonical: '/services/disposal/' },
}

export default function DisposalLayout({ children }: { children: React.ReactNode }) {
  return children
}
