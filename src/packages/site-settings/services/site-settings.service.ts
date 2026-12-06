import { SiteSettings } from '@prisma/client';
import { BadRequestError } from '@/packages/common/errors';
import { BasePrismaService } from '@/packages/common/services/prisma.service';
import { SITE_SETTINGS_DEFAULTS } from '../defaults';
import { SITE_SETTINGS_FIELDS, type SiteSettingsDto } from '../types';
import { SiteSettingsRepository } from '../repository/site-settings.repository';
import { SiteSettingsInput } from '../validation/site-settings.validation';

const ROW_ID = 'main';

/** The API's shape: a stored row, or the built-in values while none was saved. */
function toDto(row: SiteSettings | null): SiteSettingsDto {
  if (!row) return SITE_SETTINGS_DEFAULTS;
  const fields = Object.fromEntries(SITE_SETTINGS_FIELDS.map(field => [field, row[field] ?? null]));
  return { ...fields, updatedAt: row.updatedAt.toISOString() } as SiteSettingsDto;
}

export class SiteSettingsService extends BasePrismaService<'siteSettings'> {
  private static singleton: SiteSettingsService;

  constructor(repository: SiteSettingsRepository = new SiteSettingsRepository()) {
    super(repository);
  }

  public static instance(): SiteSettingsService {
    if (!SiteSettingsService.singleton) {
      SiteSettingsService.singleton = new SiteSettingsService();
    }
    return SiteSettingsService.singleton;
  }

  public async get(): Promise<SiteSettingsDto> {
    try {
      return toDto(await this.repository.findUnique({ where: { id: ROW_ID } }));
    } catch (error) {
      // Deployed before its migration (P2021: the table doesn't exist yet): the
      // built-in values keep the pages and the app working until it runs.
      if ((error as { code?: string } | null)?.code === 'P2021') return SITE_SETTINGS_DEFAULTS;
      throw error;
    }
  }

  /** Saves the sent fields; the first save fills the others from the built-in values. */
  public async update(input: Partial<SiteSettingsInput>): Promise<SiteSettingsDto> {
    const { updatedAt: _never, ...defaults } = SITE_SETTINGS_DEFAULTS;

    if ('latitude' in input || 'longitude' in input) {
      const current = (await this.repository.findUnique({ where: { id: ROW_ID } })) ?? defaults;
      const latitude = 'latitude' in input ? input.latitude : current.latitude;
      const longitude = 'longitude' in input ? input.longitude : current.longitude;
      if ((latitude == null) !== (longitude == null)) {
        throw new BadRequestError('latitude and longitude must both be set or both be empty', 'INVALID_SITE_SETTINGS');
      }
    }

    const saved = await this.repository.upsert({
      where: { id: ROW_ID },
      create: { ...defaults, ...input, id: ROW_ID },
      update: input,
    });
    return toDto(saved);
  }
}
