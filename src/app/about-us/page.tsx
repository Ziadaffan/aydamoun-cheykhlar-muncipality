import type { Metadata } from 'next';
import AboutUsPage from '@/packages/about-us/components/AboutUsPage';
import ServerData from '@/lib/server-data';
import { AboutUsService } from '@/packages/about-us/services/about-us.service';

export const metadata: Metadata = {
  title: 'من نحن | About Us',
  description:
    'تعرّف على بلدية عيدمون شيخلار ومجلسها البلدي ورسالتها في خدمة المجتمع. Learn about Aydamoun Cheikh Lahr Municipality, its council and community work in Akkar, Lebanon.',
  alternates: { canonical: '/about-us' },
};

// Server-rendered with the council from the database, refreshed at most every minute.
export const revalidate = 60;

export default function page() {
  return (
    <ServerData queries={[{ queryKey: ['council-members'], load: () => AboutUsService.instance().getCouncilMembers() }]}>
      <AboutUsPage />
    </ServerData>
  );
}
