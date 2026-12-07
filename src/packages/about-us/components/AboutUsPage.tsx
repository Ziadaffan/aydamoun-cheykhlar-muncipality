'use client';

import { useTranslation } from 'react-i18next';
import AboutUsMunicipalityInfoSection from './AboutUsMunicipalityInfoSection';
import AboutUsPresidentSection from './AboutUsPresidentSection';
import AboutUsConcilMembersSection from './AboutUsConcilMembersSection';
import { useGetCouncilMembers } from '../hooks/useGetCouncilMembers';
import Spinner from '@/packages/common/components/Spinner';
import ErrorMessage from '@/packages/common/components/ErrorMessage';
import { Council, Position } from '@prisma/client';

export default function AboutUsPage() {
  const { data, isLoading, error } = useGetCouncilMembers();
  // Derived on render (not copied into state in an effect) so the server HTML already has the council.
  const president: Council | undefined = data?.find(member => member.position === Position.PRESIDENT);
  const councilMembers: Council[] = data?.filter(member => member.position !== Position.PRESIDENT) ?? [];

  const { t } = useTranslation();

  if (isLoading) return <Spinner className="min-h-screen" />;

  if (error) return <ErrorMessage />;

  return (
    <div className="from-mist to-sand min-h-screen bg-gradient-to-r">
      {/* Municipality Info Section */}
      <AboutUsMunicipalityInfoSection t={t} />

      {/* President Section */}
      {president && <AboutUsPresidentSection t={t} president={president} />}

      {/* Council Members Section */}
      {councilMembers && <AboutUsConcilMembersSection t={t} councilMembers={councilMembers} />}
    </div>
  );
}
