import { definedOnly, fieldReaders } from '@/packages/common/utils/request-body.utils';

/** Server-side checks of the village story (JSON or form data). Code: INVALID_VILLAGE_STORY. */

export type VillageStoryInput = {
  title: string;
  tagline: string;
  teaser: string;
  description: string;
  mission: string;
  vision: string;
  titleEn: string | null;
  taglineEn: string | null;
  teaserEn: string | null;
  descriptionEn: string | null;
  missionEn: string | null;
  visionEn: string | null;
};

export const VILLAGE_STORY_LIMITS = { title: 200, tagline: 200, teaser: 200, description: 10000, mission: 10000, vision: 10000 } as const;

const FIELDS = Object.keys(VILLAGE_STORY_LIMITS) as (keyof typeof VILLAGE_STORY_LIMITS)[];

/**
 * Every field is optional (a save only changes what it sends). Arabic texts may not be
 * empty when sent; an English one sent as '' or null is cleared.
 */
export function parseVillageStoryInput(body: Record<string, unknown>): Partial<VillageStoryInput> {
  const read = fieldReaders(body, 'INVALID_VILLAGE_STORY');
  const input: Record<string, string | null | undefined> = {};
  for (const field of FIELDS) {
    input[field] = read.requiredText(field, VILLAGE_STORY_LIMITS[field], true);
    input[`${field}En`] = read.optionalText(`${field}En`, VILLAGE_STORY_LIMITS[field]);
  }
  return definedOnly(input) as Partial<VillageStoryInput>;
}
