import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About USA Pallet Solution | Nationwide Pallet Supply & Recycling',
  description: 'USA Pallet Solution passes pallet requests from across the US to our team. See how quotes work and what pallet grades mean.',
  alternates: { canonical: '/about/' },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
