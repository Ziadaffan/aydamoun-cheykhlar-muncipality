import type { Metadata } from 'next';
import NewsPage from '@/packages/news/components/NewsPage';

export const metadata: Metadata = {
  title: 'أخبار البلدية',
  description: 'آخر أخبار بلدية عيدمون شيخلار وإعلاناتها ومشاريعها وفعالياتها في عكار، لبنان.',
  alternates: { canonical: '/news' },
  robots: { index: false, follow: true },
};

export default function page() {
  return <NewsPage />;
}
