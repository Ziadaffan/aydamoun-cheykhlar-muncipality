'use client';

import { useLocalized } from '@/lib/localized';
import { SITE_SETTINGS_DEFAULTS } from '../defaults';
import { useSiteSettings } from './useSiteSettings';

/** The contact details in the visitor's language; null (or '') means "not set": hide it. */
export type LocalizedSiteSettings = {
  phone: string | null;
  emergencyPhone: string | null;
  whatsapp: string | null;
  email: string | null;
  officeHours: string | null;
  address: string | null;
  /** Both set, or null: hide the map. */
  coordinates: [number, number] | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  appStoreUrl: string | null;
  playStoreUrl: string | null;
};

const orNull = (value: string | null | undefined) => (value?.trim() ? value.trim() : null);

/** `tel:` link of a phone number (digits and a leading +). */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

/** WhatsApp chat link of a phone number (digits only). */
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

/**
 * The contact details in the visitor's language. `settings` is undefined while loading
 * (show a skeleton or nothing); if the API fails the built-in values are used, so pages never break.
 */
export function useLocalizedSiteSettings(): { settings: LocalizedSiteSettings | undefined; isLoading: boolean } {
  const loc = useLocalized();
  const { data, isLoading, isError } = useSiteSettings();
  const source = data ?? (isError ? SITE_SETTINGS_DEFAULTS : undefined);
  if (!source) return { settings: undefined, isLoading };

  const officeHours = orNull(source.officeHours);
  const address = orNull(source.address);
  return {
    isLoading: false,
    settings: {
      phone: orNull(source.phone),
      emergencyPhone: orNull(source.emergencyPhone),
      whatsapp: orNull(source.whatsapp),
      email: orNull(source.email),
      // English when it exists, Arabic otherwise (an English-only value is shown too).
      officeHours: orNull(officeHours ? loc(officeHours, source.officeHoursEn) : source.officeHoursEn),
      address: orNull(address ? loc(address, source.addressEn) : source.addressEn),
      coordinates: typeof source.latitude === 'number' && typeof source.longitude === 'number' ? [source.latitude, source.longitude] : null,
      facebookUrl: orNull(source.facebookUrl),
      instagramUrl: orNull(source.instagramUrl),
      youtubeUrl: orNull(source.youtubeUrl),
      appStoreUrl: orNull(source.appStoreUrl),
      playStoreUrl: orNull(source.playStoreUrl),
    },
  };
}
