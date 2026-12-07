import type { Metadata } from 'next';
import ServicesPage from '@/packages/services/components/ServicesPage';
import ServerData from '@/lib/server-data';
import { ServiceService } from '@/packages/services/services/services.service';

export const metadata: Metadata = {
  title: 'الخدمات | Services',
  description:
    'خدمات بلدية عيدمون شيخلار للمواطنين: رخص البناء، الخدمات البيئية والإدارية، النماذج الرسمية والشكاوى. Municipal services of Aydamoun Cheikh Lahr: permits, environmental and administrative services, official forms and complaints.',
  alternates: { canonical: '/services' },
};

export const revalidate = 60;

export default function page() {
  return (
    <ServerData queries={[{ queryKey: ['services'], load: () => ServiceService.instance().getServices() }]}>
      <ServicesPage />
    </ServerData>
  );
}
