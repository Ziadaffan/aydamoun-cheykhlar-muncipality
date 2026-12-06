import { useQuery } from '@tanstack/react-query';
import type { SiteSettingsDto } from '../types';

export const SITE_SETTINGS_QUERY_KEY = ['site-settings'] as const;

export const getSiteSettings = async (init?: RequestInit): Promise<SiteSettingsDto> => {
  const response = await fetch('/api/site-settings', init);
  if (!response.ok) throw new Error('Failed to fetch the site settings');
  return response.json();
};

/** The municipality's contact details and links, managed by the admins. */
export const useSiteSettings = () => useQuery({ queryKey: SITE_SETTINGS_QUERY_KEY, queryFn: () => getSiteSettings() });
