import type { Metadata } from 'next';
import JobsPage from '@/packages/jobs/components/JobsPage';
import ServerData from '@/lib/server-data';
import { JobsService } from '@/packages/jobs/services/jobs.service';

export const metadata: Metadata = {
  title: 'الوظائف | Jobs',
  description: 'فرص العمل في عيدمون شيخلار وجوارها. Job opportunities in Aydamoun Cheikh Lahr and the surrounding area, Akkar, Lebanon.',
  alternates: { canonical: '/jobs' },
};

export const revalidate = 60;

export default function page() {
  return (
    <ServerData queries={[{ queryKey: ['jobs'], load: () => JobsService.instance().getJobs() }]}>
      <JobsPage />
    </ServerData>
  );
}
