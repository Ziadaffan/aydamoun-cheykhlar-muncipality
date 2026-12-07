import type { Metadata } from 'next';
import HomePage from '@/packages/home/components/HomePage';
import ServerData from '@/lib/server-data';
import { NewsService } from '@/packages/news/service/news.service';
import { AnnouncementsService } from '@/packages/announcements/services/announcements.service';
import { VillageStoryService } from '@/packages/village-story/services/village-story.service';
import { VILLAGE_STORY_QUERY_KEY } from '@/packages/village-story/hooks/useVillageStory';

export const metadata: Metadata = {
  title: 'الصفحة الرئيسية | Home',
  description:
    'الموقع الرسمي لبلدية عيدمون شيخلار في عكار، لبنان. أخبار البلدية، خدمات المواطنين، تاريخ البلدة ومعلومات التواصل. Official website of Aydamoun Cheikh Lahr Municipality, with local services, news and village history.',
  alternates: { canonical: '/' },
};

export const revalidate = 60;

export default function Index() {
  return (
    <ServerData
      queries={[
        // Same requests as HomeLatestNews (/api/news?category=ALL&summary=1) and HomeAnnouncements (limit 3).
        { queryKey: ['news', 'home-latest'], load: () => NewsService.instance().getNewsByCategory('ALL', { summary: true }) },
        { queryKey: ['announcements', 'public', 3], load: () => AnnouncementsService.instance().getAnnouncements({ limit: 3 }) },
        { queryKey: [...VILLAGE_STORY_QUERY_KEY], load: () => VillageStoryService.instance().get() },
      ]}
    >
      <HomePage />
    </ServerData>
  );
}
