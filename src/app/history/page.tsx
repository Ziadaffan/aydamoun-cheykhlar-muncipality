import type { Metadata } from 'next';
import HistoryPage from '@/packages/history/components/HistoryPage';
import ServerData from '@/lib/server-data';
import { HistoryService } from '@/packages/history/services/history.service';
import { VillageStoryService } from '@/packages/village-story/services/village-story.service';
import { VILLAGE_STORY_QUERY_KEY } from '@/packages/village-story/hooks/useVillageStory';

export const metadata: Metadata = {
  title: 'حكاية بلدتنا | Our Village History',
  description:
    'اكتشف تاريخ عيدمون وشيخلار وتراثهما في قضاء عكار شمال لبنان. Explore the history and heritage of Aydamoun and Cheikh Lahr in Akkar, northern Lebanon.',
  alternates: { canonical: '/history' },
};

export const revalidate = 60;

export default function page() {
  return (
    <ServerData
      queries={[
        { queryKey: ['history', 'public'], load: () => HistoryService.instance().getEntries() },
        { queryKey: [...VILLAGE_STORY_QUERY_KEY], load: () => VillageStoryService.instance().get() },
      ]}
    >
      <HistoryPage />
    </ServerData>
  );
}
