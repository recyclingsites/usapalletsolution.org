import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pallet Repair | Request Repairs Nationwide',
  description: 'Have damaged pallets worth fixing? Send a free, no-obligation request for pallet repair and we pass it to our team. Availability depends on current inventory and your location.',
  alternates: { canonical: '/services/repair/' },
}

export default function RepairLayout({ children }: { children: React.ReactNode }) {
  return children
}
