import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/mobile-auth';
import { ApiErrorHandler, BadRequestError } from '@/packages/common/errors';
import { returnProperErrorMessage } from '@/packages/common/utils/error.utils';
import { SiteSettingsService } from '@/packages/site-settings/services/site-settings.service';
import { parseSiteSettingsInput } from '@/packages/site-settings/validation/site-settings.validation';

export const dynamic = 'force-dynamic';
const siteSettingsService = SiteSettingsService.instance();

/** Public: the municipality's contact details and links (the built-in values until an admin saves them). */
export const GET = ApiErrorHandler(async (): Promise<NextResponse> => {
  try {
    return NextResponse.json(await siteSettingsService.get(), {
      status: 200,
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (error) {
    return returnProperErrorMessage(error);
  }
});

/**
 * Admin, JSON: any of the fields of GET (but `updatedAt`); '' or null clears one.
 * Answers with the saved record in the GET shape.
 */
export const PUT = ApiErrorHandler(async (request: NextRequest): Promise<NextResponse> => {
  try {
    await requireAdmin(request);

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new BadRequestError('Invalid body', 'INVALID_SITE_SETTINGS');
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new BadRequestError('Invalid body', 'INVALID_SITE_SETTINGS');
    }

    const settings = await siteSettingsService.update(parseSiteSettingsInput(body as Record<string, unknown>));

    return NextResponse.json(settings, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return returnProperErrorMessage(error);
  }
});
