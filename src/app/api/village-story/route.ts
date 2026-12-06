import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/mobile-auth';
import { ApiErrorHandler } from '@/packages/common/errors';
import { returnProperErrorMessage } from '@/packages/common/utils/error.utils';
import { readAdminBody } from '@/packages/common/utils/request-body.utils';
import { VillageStoryService } from '@/packages/village-story/services/village-story.service';
import { parseVillageStoryInput } from '@/packages/village-story/validation/village-story.validation';

export const dynamic = 'force-dynamic';
const villageStoryService = VillageStoryService.instance();

/** Public: "Our village's story" (the built-in texts until an admin saves it). */
export const GET = ApiErrorHandler(async (): Promise<NextResponse> => {
  try {
    return NextResponse.json(await villageStoryService.get(), {
      status: 200,
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (error) {
    return returnProperErrorMessage(error);
  }
});

/**
 * Admin: any of { title, tagline, teaser, description, mission, vision } and their
 * `…En` versions ('' clears an English one), plus an optional `image` file, as JSON
 * or form data. There is no "remove image": without one the default photo is shown.
 */
export const PUT = ApiErrorHandler(async (request: NextRequest): Promise<NextResponse> => {
  try {
    await requireAdmin(request);
    const { data, imageFile } = await readAdminBody(request, 'INVALID_VILLAGE_STORY');

    const story = await villageStoryService.update(parseVillageStoryInput(data), imageFile);

    return NextResponse.json(story, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return returnProperErrorMessage(error);
  }
});
