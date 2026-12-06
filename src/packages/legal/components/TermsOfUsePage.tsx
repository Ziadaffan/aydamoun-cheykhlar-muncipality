'use client';

import { useTranslation } from 'react-i18next';
import { useLegalContactLines } from '../hooks/useLegalContactLines';
import LegalPage, { withContact } from './LegalPage';

const SECTION_KEYS = [
  'acceptance',
  'accounts',
  'acceptableUse',
  'submissions',
  'content',
  'availability',
  'liability',
  'termination',
  'law',
  'changes',
  'contact',
] as const;

export default function TermsOfUsePage() {
  const { t } = useTranslation();
  // The municipality's email, phone and address, as managed by the admins.
  const contactLines = useLegalContactLines();

  return (
    <LegalPage
      title={t('legal.terms.title')}
      lastUpdated={t('legal.terms.lastUpdated')}
      intro={t('legal.terms.intro')}
      sections={SECTION_KEYS.map(key => ({
        heading: t(`legal.terms.sections.${key}.heading`),
        body: withContact(key, t(`legal.terms.sections.${key}.body`, { returnObjects: true }) as unknown as string[], contactLines),
      }))}
    />
  );
}
