import type { Metadata } from 'next';
import HomePage from '@/packages/home/components/HomePage';

export const metadata: Metadata = {
  title: 'الصفحة الرئيسية | Home',
  description:
    'الموقع الرسمي لبلدية عيدمون شيخلار في عكار، لبنان. أخبار البلدية، خدمات المواطنين، تاريخ البلدة ومعلومات التواصل. Official website of Aydamoun Cheikh Lahr Municipality, with local services, news and village history.',
  alternates: { canonical: '/' },
};

export default function Index() {
  return <HomePage />;
}
