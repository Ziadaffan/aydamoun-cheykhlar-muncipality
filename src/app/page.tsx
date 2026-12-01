import type { Metadata } from 'next';
import HomePage from '@/packages/home/components/HomePage';

export const metadata: Metadata = {
  title: 'الصفحة الرئيسية',
  description: 'الموقع الرسمي لبلدية عيدمون شيخلار في عكار، لبنان. أخبار البلدية، خدمات المواطنين، تاريخ البلدة ومعلومات التواصل.',
  alternates: { canonical: '/' },
};

export default function Index() {
  return <HomePage />;
}
