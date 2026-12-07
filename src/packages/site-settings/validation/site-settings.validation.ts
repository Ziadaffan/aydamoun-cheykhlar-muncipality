import { BadRequestError } from '@/packages/common/errors';
import { definedOnly, fieldReaders } from '@/packages/common/utils/request-body.utils';
import { EMAIL_PATTERN, isHttpsUrl, PHONE_PATTERN, SITE_SETTINGS_LIMITS } from '../rules';

/** Server-side checks of the contact details and links (JSON). Code: INVALID_SITE_SETTINGS. */

const CODE = 'INVALID_SITE_SETTINGS';

export type SiteSettingsInput = {
  phone: string | null;
  emergencyPhone: string | null;
  whatsapp: string | null;
  email: string | null;
  officeHours: string | null;
  officeHoursEn: string | null;
  address: string | null;
  addressEn: string | null;
  latitude: number | null;
  longitude: number | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  appStoreUrl: string | null;
  playStoreUrl: string | null;
};

const PHONE_FIELDS = ['phone', 'emergencyPhone', 'whatsapp'] as const;
const TEXT_FIELDS = ['officeHours', 'officeHoursEn', 'address', 'addressEn'] as const;
const URL_FIELDS = ['facebookUrl', 'instagramUrl', 'youtubeUrl', 'appStoreUrl', 'playStoreUrl'] as const;

/**
 * Every field is optional (a save only changes what it sends); '' or null clears one.
 * Latitude and longitude must end up both set or both empty: checked by the service
 * against the saved record.
 */
export function parseSiteSettingsInput(body: Record<string, unknown>): Partial<SiteSettingsInput> {
  const read = fieldReaders(body, CODE);
  const fail = (message: string) => new BadRequestError(message, CODE);
  const input: Record<string, string | number | null | undefined> = {};

  for (const field of PHONE_FIELDS) {
    const value = read.optionalText(field, SITE_SETTINGS_LIMITS.phone);
    if (value && !PHONE_PATTERN.test(value)) throw fail(`${field} is not a phone number`);
    input[field] = value;
  }

  const email = read.optionalText('email', SITE_SETTINGS_LIMITS.email);
  if (email && !EMAIL_PATTERN.test(email)) throw fail('email is invalid');
  input.email = email;

  for (const field of TEXT_FIELDS) {
    input[field] = read.optionalText(field, SITE_SETTINGS_LIMITS.text);
  }

  input.latitude = coordinate(body, 'latitude', 90, fail);
  input.longitude = coordinate(body, 'longitude', 180, fail);

  for (const field of URL_FIELDS) {
    const value = read.optionalText(field, SITE_SETTINGS_LIMITS.url);
    if (value && !isHttpsUrl(value)) throw fail(`${field} must be an https:// link`);
    input[field] = value;
  }

  return definedOnly(input) as Partial<SiteSettingsInput>;
}

/** A number within ±limit; '' or null clears it (null), absent stays undefined. */
function coordinate(body: Record<string, unknown>, key: string, limit: number, fail: (m: string) => Error): number | null | undefined {
  const value = body[key];
  if (value === undefined) return undefined;
  if (value === null || (typeof value === 'string' && !value.trim())) return null;
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number(value.trim()) : NaN;
  if (!Number.isFinite(n) || n < -limit || n > limit) throw fail(`${key} must be between -${limit} and ${limit}`);
  return n;
}
