import type { Metadata } from 'next';
import AssociationsPage from '@/packages/associations/components/AssociationsPage';
import ServerData from '@/lib/server-data';
import { AssociationsService } from '@/packages/associations/services/associations.service';

export const metadata: Metadata = {
  title: 'المؤسسات | Associations',
  description: 'المؤسسات والجمعيات في عيدمون شيخلار. Associations and organizations of Aydamoun Cheikh Lahr, Akkar, Lebanon.',
  alternates: { canonical: '/associations' },
};

export const revalidate = 60;

export default function page() {
  return (
    <ServerData queries={[{ queryKey: ['associations'], load: () => AssociationsService.instance().getAssociations() }]}>
      <AssociationsPage />
    </ServerData>
  );
}
