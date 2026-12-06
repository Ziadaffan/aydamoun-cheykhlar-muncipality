import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { VILLAGE_STORY_QUERY_KEY } from '@/packages/village-story/hooks/useVillageStory';
import type { VillageStoryDto } from '@/packages/village-story/types';
import { adminFetch } from '../common/adminApi';

const URL = '/api/village-story';
// A fresh copy: the public answer may be served from the CDN cache for a minute.
const freshUrl = () => `${URL}?fresh=${Date.now()}`;
const ADMIN_KEY = [...VILLAGE_STORY_QUERY_KEY, 'admin'] as const;

/** The story as saved now (bypassing caches), to fill the admin form. */
export const useVillageStoryForAdmin = () =>
  useQuery({ queryKey: ADMIN_KEY, queryFn: () => adminFetch<VillageStoryDto>(freshUrl(), { cache: 'no-store' }), refetchOnWindowFocus: false });

/** PUT /api/village-story; the answer becomes the cached story and the public pages refetch. */
export const useSaveVillageStory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (init: RequestInit) => adminFetch<VillageStoryDto>(URL, init),
    onSuccess: story => {
      queryClient.setQueryData(ADMIN_KEY, story);
      queryClient.setQueryData(VILLAGE_STORY_QUERY_KEY, story);
    },
  });
};
