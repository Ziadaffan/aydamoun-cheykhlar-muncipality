import type { Metadata } from 'next';
import DocumentsPage from '@/packages/document/component/DocumentsPage';
import ServerData from '@/lib/server-data';
import { DocumentService } from '@/packages/document/services/document.service';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'المستندات | Documents',
  description: 'مستندات ونماذج بلدية عيدمون شيخلار. Official documents and forms of Aydamoun Cheikh Lahr Municipality.',
  alternates: { canonical: '/documents' },
};

export const revalidate = 60;

export default function page() {
  return (
    <ServerData queries={[{ queryKey: ['documents'], load: () => DocumentService.instance().getAllDocuments(SITE_URL) }]}>
      <DocumentsPage />
    </ServerData>
  );
}
