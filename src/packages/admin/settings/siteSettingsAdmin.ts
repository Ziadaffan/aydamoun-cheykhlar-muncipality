import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { SITE_SETTINGS_QUERY_KEY } from '@/packages/site-settings/hooks/useSiteSettings';
import type { SiteSettingsDto } from '@/packages/site-settings/types';
import { adminFetch } from '../common/adminApi';

const URL = '/api/site-settings';
// A fresh copy: the public answer may be served from the CDN cache for a minute.
const freshUrl = () => `${URL}?fresh=${Date.now()}`;
const ADMIN_KEY = [...SITE_SETTINGS_QUERY_KEY, 'admin'] as const;

/** The settings as saved now (bypassing caches), to fill the admin form. */
export const useSiteSettingsForAdmin = () =>
  useQuery({ queryKey: ADMIN_KEY, queryFn: () => adminFetch<SiteSettingsDto>(freshUrl(), { cache: 'no-store' }), refetchOnWindowFocus: false });

/** PUT /api/site-settings; the answer becomes the cached settings and the public pages show it. */
export const useSaveSiteSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (init: RequestInit) => adminFetch<SiteSettingsDto>(URL, init),
    onSuccess: settings => {
      queryClient.setQueryData(ADMIN_KEY, settings);
      queryClient.setQueryData(SITE_SETTINGS_QUERY_KEY, settings);
    },
  });
};
