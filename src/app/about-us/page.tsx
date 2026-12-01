import type { Metadata } from 'next';
import AboutUsPage from '@/packages/about-us/components/AboutUsPage';

export const metadata: Metadata = {
  title: 'من نحن | About Us',
  description:
    'تعرّف على بلدية عيدمون شيخلار ومجلسها البلدي ورسالتها في خدمة المجتمع. Learn about Aydamoun Cheikh Lahr Municipality, its council and community work in Akkar, Lebanon.',
  alternates: { canonical: '/about-us' },
};

export default function page() {
  return <AboutUsPage />;
}
