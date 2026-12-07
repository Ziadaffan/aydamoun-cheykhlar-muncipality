import type { Metadata } from 'next';
import NewsPage from '@/packages/news/components/NewsPage';
import ServerData from '@/lib/server-data';
import { NewsService } from '@/packages/news/service/news.service';

export const metadata: Metadata = {
  title: 'أخبار البلدية',
  description: 'آخر أخبار بلدية عيدمون شيخلار وإعلاناتها ومشاريعها وفعالياتها في عكار، لبنان.',
  alternates: { canonical: '/news' },
  robots: { index: false, follow: true },
};

export const revalidate = 60;

export default function page() {
  const news = NewsService.instance();
  return (
    <ServerData
      queries={[
        { queryKey: ['featuredNews'], load: () => news.getFeaturedNews() },
        { queryKey: ['newsCategories'], load: () => news.getNewsCategories() },
        // The list starts on "all categories".
        { queryKey: ['news', 'ALL'], load: () => news.getNewsByCategory('ALL') },
      ]}
    >
      <NewsPage />
    </ServerData>
  );
}
