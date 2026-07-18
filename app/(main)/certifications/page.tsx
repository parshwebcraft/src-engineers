import type { Metadata } from 'next';
import CertificationsPage from '@/components/CertificationsPage';

export const metadata: Metadata = {
  title: 'Licenses & Certifications | SRS Engineers',
  description:
    'SRS Engineers is an ISO 9001:2015 certified company holding Class I CPWD electrical contractor license and other government approvals.',
  keywords: 'CPWD Class I Contractor, ISO 9001:2015, Electrical Contractor License, Pune, Government approved contractor',
};

export default function Certifications() {
  return <CertificationsPage />;
}
