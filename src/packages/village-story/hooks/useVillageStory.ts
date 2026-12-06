import { useQuery } from '@tanstack/react-query';
import type { VillageStoryDto } from '../types';

export const VILLAGE_STORY_QUERY_KEY = ['village-story'] as const;

export const getVillageStory = async (init?: RequestInit): Promise<VillageStoryDto> => {
  const response = await fetch('/api/village-story', init);
  if (!response.ok) throw new Error('Failed to fetch the village story');
  return response.json();
};

/** "Our village's story" (texts and photo), managed by the admins. */
export const useVillageStory = () => useQuery({ queryKey: VILLAGE_STORY_QUERY_KEY, queryFn: () => getVillageStory() });
