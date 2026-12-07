'use client';

import { useTranslation } from 'react-i18next';
import { useLocalizedSiteSettings } from '@/packages/site-settings/hooks/useLocalizedSiteSettings';

/** The "contact us" lines of the legal pages, from the site settings; only the details that are set. */
export function useLegalContactLines(): string[] {
  const { t } = useTranslation();
  const { settings } = useLocalizedSiteSettings();
  if (!settings) return [];

  const lines: string[] = [];
  if (settings.email) lines.push(t('legal.contactLines.email', { email: settings.email }));
  if (settings.phone) lines.push(t('legal.contactLines.phone', { phone: settings.phone }));
  if (settings.address) lines.push(t('legal.contactLines.address', { address: settings.address }));
  return lines;
}
