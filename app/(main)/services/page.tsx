import type { Metadata } from 'next';
import ServicesPage from '@/components/ServicesPage';

export const metadata: Metadata = {
  title: 'Electrical Contracting & Consultancy Services | SRS Engineers',
  description:
    'Our services include HT/LT electrical contracting, substation installation, panel manufacturing, testing & commissioning, and electrical consultancy in Pune, Maharashtra.',
  keywords: 'HT/LT Contractor Maharashtra, Substation Contractor, Electrical Consultant Pune, Panel Manufacturing, electrical services Pune',
};

export default function Services() {
  return <ServicesPage />;
}
