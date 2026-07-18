import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';

export const metadata: Metadata = {
  title: 'SRS Engineers | Government Electrical Contractor & HT/LT Contractor Pune',
  description:
    'SRS Engineers is a leading Government-approved Class I Electrical Contractor & HT/LT Contractor in Pune, Maharashtra. Specializing in substation contracting, panel manufacturing, and electrical consultancy.',
  keywords: 'Electrical Contractor Pune, HT/LT Contractor Maharashtra, Electrical Consultant Pune, Substation Contractor, government electrical contractor, Pune',
};

export default function Home() {
  return <HomePage />;
}
