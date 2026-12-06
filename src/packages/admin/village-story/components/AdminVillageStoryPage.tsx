'use client';

import { useTranslation } from 'react-i18next';
import AdminPage from '../../common/AdminPage';
import { useVillageStoryForAdmin } from '../villageStoryAdmin';
import VillageStoryForm from './VillageStoryForm';

export default function AdminVillageStoryPage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useVillageStoryForAdmin();

  return (
    <AdminPage
      title={t('admin.villageStory.title')}
      description={t('admin.villageStory.description')}
      width="narrow"
      isLoading={isLoading}
      error={error}
    >
      {/* Mounted once with the loaded values: a background refetch never resets what the admin typed. */}
      {data && <VillageStoryForm story={data} />}
    </AdminPage>
  );
}
