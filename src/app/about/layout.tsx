import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About USA Pallet Solution | Nationwide Pallet Supply & Recycling',
  description: 'USA Pallet Solution works with pallet buyers and sellers across the US. See how quotes work and what pallet grades mean.',
  alternates: { canonical: '/about/' },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
