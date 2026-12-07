/**
 * The municipality's contact details and links as GET/PUT /api/site-settings send them
 * (the website and the app). null means "not set": the website and the app hide it.
 */
export type SiteSettingsDto = {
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
  /** ISO date of the last save; null while the built-in values are shown. */
  updatedAt: string | null;
};

/** Every field of the record but `updatedAt`, in the order of the API. */
export const SITE_SETTINGS_FIELDS = [
  'phone',
  'emergencyPhone',
  'whatsapp',
  'email',
  'officeHours',
  'officeHoursEn',
  'address',
  'addressEn',
  'latitude',
  'longitude',
  'facebookUrl',
  'instagramUrl',
  'youtubeUrl',
  'appStoreUrl',
  'playStoreUrl',
] as const satisfies readonly Exclude<keyof SiteSettingsDto, 'updatedAt'>[];

export type SiteSettingsField = (typeof SITE_SETTINGS_FIELDS)[number];
