import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us | SRS Engineers | Electrical Contractor in Pune',
  description:
    'Get in touch with SRS Engineers for government contracting, industrial electrical services, and consultancy in Pune. Request a free quote today.',
  keywords: 'Contact SRS Engineers, Electrical Contractor Pune, Electrical Consultant Pune, Pune, office address Pune',
};

export default function Contact() {
  return <ContactPage />;
}
