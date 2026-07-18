import type { Metadata } from 'next';
import ProjectsPage from '@/components/ProjectsPage';

export const metadata: Metadata = {
  title: 'Electrical Projects Portfolio | SRS Engineers Pune',
  description:
    'Explore our portfolio of completed government, industrial, and commercial electrical contracting projects across Maharashtra and India.',
  keywords: 'Electrical Projects, HT/LT contracting, Substation Contractor, Pune, Maharashtra, government contractor portfolio',
};

export default function Projects() {
  return <ProjectsPage />;
}
