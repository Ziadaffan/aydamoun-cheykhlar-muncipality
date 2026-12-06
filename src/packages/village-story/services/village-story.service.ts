import { VillageStory } from '@prisma/client';
import { BasePrismaService } from '@/packages/common/services/prisma.service';
import { destroyImage, uploadImage } from '@/packages/common/services/image.service';
import { DEFAULT_VILLAGE_STORY_IMAGE, VILLAGE_STORY_DEFAULTS } from '../defaults';
import type { VillageStoryDto } from '../types';
import { VillageStoryRepository } from '../repository/village-story.repository';
import { VillageStoryInput } from '../validation/village-story.validation';

const IMAGE_FOLDER = 'village-story';
const ROW_ID = 'main';

/** The API's shape: a stored row, or the built-in texts while none was saved. */
function toDto(row: VillageStory | null): VillageStoryDto {
  if (!row) return VILLAGE_STORY_DEFAULTS;
  return {
    title: row.title,
    titleEn: row.titleEn,
    tagline: row.tagline,
    taglineEn: row.taglineEn,
    teaser: row.teaser,
    teaserEn: row.teaserEn,
    description: row.description,
    descriptionEn: row.descriptionEn,
    mission: row.mission,
    missionEn: row.missionEn,
    vision: row.vision,
    visionEn: row.visionEn,
    imageUrl: row.imageUrl || DEFAULT_VILLAGE_STORY_IMAGE,
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** Only images uploaded for the story are ever deleted, never the default photo. */
const isOwnUpload = (value: string | null | undefined): value is string => !!value && value !== DEFAULT_VILLAGE_STORY_IMAGE;

export class VillageStoryService extends BasePrismaService<'villageStory'> {
  private static singleton: VillageStoryService;

  constructor(repository: VillageStoryRepository = new VillageStoryRepository()) {
    super(repository);
  }

  public static instance(): VillageStoryService {
    if (!VillageStoryService.singleton) {
      VillageStoryService.singleton = new VillageStoryService();
    }
    return VillageStoryService.singleton;
  }

  public async get(): Promise<VillageStoryDto> {
    try {
      return toDto(await this.repository.findUnique({ where: { id: ROW_ID } }));
    } catch (error) {
      // Deployed before its migration (P2021: the table doesn't exist yet): the
      // built-in texts keep the pages and the app working until it runs.
      if ((error as { code?: string } | null)?.code === 'P2021') return VILLAGE_STORY_DEFAULTS;
      throw error;
    }
  }

  /** Saves the sent fields; the first save fills the others from the built-in texts. */
  public async update(input: Partial<VillageStoryInput>, imageFile?: File): Promise<VillageStoryDto> {
    const existing = await this.repository.findUnique({ where: { id: ROW_ID } });
    const imageUrl = imageFile ? await uploadImage(imageFile, IMAGE_FOLDER) : undefined;

    const { imageUrl: _defaultImage, updatedAt: _never, ...defaultTexts } = VILLAGE_STORY_DEFAULTS;

    let saved: VillageStory;
    try {
      saved = await this.repository.upsert({
        where: { id: ROW_ID },
        create: { ...defaultTexts, ...input, id: ROW_ID, imageUrl: imageUrl ?? null },
        update: { ...input, ...(imageUrl ? { imageUrl } : {}) },
      });
    } catch (error) {
      // The new upload isn't used: remove it again.
      if (imageUrl) await destroyImage(imageUrl);
      throw error;
    }
    if (imageUrl && isOwnUpload(existing?.imageUrl) && existing.imageUrl !== imageUrl) {
      await destroyImage(existing.imageUrl);
    }
    return toDto(saved);
  }
}
