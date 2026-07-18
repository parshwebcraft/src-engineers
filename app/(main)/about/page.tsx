import type { Metadata } from 'next';
import AboutPage from '@/components/AboutPage';

export const metadata: Metadata = {
  title: 'About Us | SRS Engineers | Leading Electrical Contractor Pune',
  description:
    'Learn about SRS Engineers, a trusted CPWD Class I government electrical contractor with 18+ years of experience delivering HT/LT projects in Pune & Pan India.',
  keywords: 'About SRS Engineers, Electrical Contractor Pune, CPWD Class I Contractor, HT/LT contracting, Pune, Maharashtra',
};

export default function About() {
  return <AboutPage />;
}
