import type { Metadata } from 'next';
import AnnouncementsPage from '@/packages/announcements/components/AnnouncementsPage';
import ServerData from '@/lib/server-data';
import { AnnouncementsService } from '@/packages/announcements/services/announcements.service';

export const metadata: Metadata = {
  title: 'الإعلانات | Announcements',
  description: 'إعلانات بلدية عيدمون شيخلار الحالية. Current announcements from Aydamoun Cheikh Lahr Municipality, Akkar, Lebanon.',
  alternates: { canonical: '/announcements' },
};

export const revalidate = 60;

export default function Page() {
  return (
    <ServerData queries={[{ queryKey: ['announcements', 'public', 'all'], load: () => AnnouncementsService.instance().getAnnouncements() }]}>
      <AnnouncementsPage />
    </ServerData>
  );
}
