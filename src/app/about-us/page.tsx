import type { Metadata } from 'next';
import AboutUsPage from '@/packages/about-us/components/AboutUsPage';

export const metadata: Metadata = {
  title: 'من نحن',
  description: 'تعرّف على بلدية عيدمون شيخلار ومجلسها البلدي ورسالتها ورؤيتها في خدمة المجتمع والتنمية المحلية.',
  alternates: { canonical: '/about-us' },
};

export default function page() {
  return <AboutUsPage />;
}
