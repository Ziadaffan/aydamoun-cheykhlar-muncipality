'use client';

import { useTranslation } from 'react-i18next';
import { useLegalContactLines } from '../hooks/useLegalContactLines';
import LegalPage, { withContact } from './LegalPage';

const SECTION_KEYS = ['collect', 'use', 'share', 'retention', 'rights', 'security', 'cookies', 'children', 'changes', 'contact'] as const;

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();
  // The municipality's email, phone and address, as managed by the admins.
  const contactLines = useLegalContactLines();

  return (
    <LegalPage
      title={t('legal.privacy.title')}
      lastUpdated={t('legal.privacy.lastUpdated')}
      intro={t('legal.privacy.intro')}
      sections={SECTION_KEYS.map(key => ({
        heading: t(`legal.privacy.sections.${key}.heading`),
        body: withContact(key, t(`legal.privacy.sections.${key}.body`, { returnObjects: true }) as unknown as string[], contactLines),
      }))}
    />
  );
}
