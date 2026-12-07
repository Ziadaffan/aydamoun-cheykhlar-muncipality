'use client';

import { useTranslation } from 'react-i18next';
import AdminPage from '../../common/AdminPage';
import { useSiteSettingsForAdmin } from '../siteSettingsAdmin';
import SiteSettingsForm from './SiteSettingsForm';

export default function AdminSiteSettingsPage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useSiteSettingsForAdmin();

  return (
    <AdminPage title={t('admin.settings.title')} description={t('admin.settings.description')} width="narrow" isLoading={isLoading} error={error}>
      {/* Mounted once with the loaded values: a background refetch never resets what the admin typed. */}
      {data && <SiteSettingsForm settings={data} />}
    </AdminPage>
  );
}
