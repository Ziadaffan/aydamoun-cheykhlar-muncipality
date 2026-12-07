'use client';

import { useLocalized } from '@/lib/localized';
import { DEFAULT_VILLAGE_STORY_IMAGE, VILLAGE_STORY_DEFAULTS } from '../defaults';
import { useVillageStory } from './useVillageStory';

export type LocalizedVillageStory = {
  title: string;
  tagline: string;
  teaser: string;
  description: string;
  mission: string;
  vision: string;
  imageUrl: string;
};

/**
 * The village story in the visitor's language. `story` is undefined while loading
 * (show a skeleton); if the API fails the built-in texts are used, so pages never break.
 */
export function useLocalizedVillageStory(): { story: LocalizedVillageStory | undefined; isLoading: boolean } {
  const loc = useLocalized();
  const { data, isLoading, isError } = useVillageStory();
  const source = data ?? (isError ? VILLAGE_STORY_DEFAULTS : undefined);
  if (!source) return { story: undefined, isLoading };

  return {
    isLoading: false,
    story: {
      title: loc(source.title, source.titleEn),
      tagline: loc(source.tagline, source.taglineEn),
      teaser: loc(source.teaser, source.teaserEn),
      description: loc(source.description, source.descriptionEn),
      mission: loc(source.mission, source.missionEn),
      vision: loc(source.vision, source.visionEn),
      imageUrl: source.imageUrl || DEFAULT_VILLAGE_STORY_IMAGE,
    },
  };
}
