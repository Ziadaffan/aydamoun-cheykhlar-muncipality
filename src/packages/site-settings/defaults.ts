import type { SiteSettingsDto } from './types';

/**
 * The contact details before an admin saves them (and the website's fallback when the
 * API cannot be reached): what the site and the app showed until now.
 */
export const SITE_SETTINGS_DEFAULTS: SiteSettingsDto = {
  phone: '+961 6 000 000',
  emergencyPhone: null,
  whatsapp: null,
  email: 'info@aydamoun-cheykhlar-municipality.org',
  officeHours: 'الأحد - الخميس: 8:00 ص - 4:00 م',
  officeHoursEn: 'Sunday - Thursday: 8:00 AM - 4:00 PM',
  address: 'بلدية عيدمون شيخلار، لبنان',
  addressEn: 'Aydamoun Cheykhlar Municipality, Lebanon',
  latitude: 34.6003043,
  longitude: 36.2888408,
  facebookUrl: null,
  instagramUrl: null,
  youtubeUrl: null,
  appStoreUrl: null,
  playStoreUrl: null,
  updatedAt: null,
};
