'use client';

import { ReactNode, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import ControlledInputText from '@/packages/common/components/form/ControlledInputText';
import ControlledTextArea from '@/packages/common/components/form/ControlledTextArea';
import InfoMessage from '@/packages/common/components/form/InfoMessage';
import Button from '@/packages/common/components/Button';
import type { SiteSettingsDto } from '@/packages/site-settings/types';
import { EMAIL_PATTERN, isHttpsUrl, PHONE_PATTERN, SITE_SETTINGS_LIMITS } from '@/packages/site-settings/rules';
import { EnglishInput } from '../../common/EnglishFields';
import { jsonBody } from '../../common/adminApi';
import { adminErrorKey } from '../../common/imageValidation';
import { useSaveSiteSettings } from '../siteSettingsAdmin';

const PHONE_FIELDS = ['phone', 'emergencyPhone', 'whatsapp'] as const;
const TEXT_FIELDS = ['officeHours', 'officeHoursEn', 'address', 'addressEn'] as const;
const URL_FIELDS = ['facebookUrl', 'instagramUrl', 'youtubeUrl', 'appStoreUrl', 'playStoreUrl'] as const;

type FormValues = Record<
  (typeof PHONE_FIELDS)[number] | (typeof TEXT_FIELDS)[number] | (typeof URL_FIELDS)[number] | 'email' | 'latitude' | 'longitude',
  string
>;

const isNumberIn = (value: string, limit: number) => {
  const n = Number(value);
  return value.trim() !== '' && Number.isFinite(n) && n >= -limit && n <= limit;
};

/** Same rules as the API (INVALID_SITE_SETTINGS); every field may be left empty to hide it. */
function buildSchema(t: (key: string, options?: Record<string, unknown>) => string) {
  const text = (max: number) =>
    yup
      .string()
      .trim()
      .max(max, () => t('admin.settings.errors.tooLong', { max }))
      .default('');
  const phone = () =>
    text(SITE_SETTINGS_LIMITS.phone).test(
      'phone',
      () => t('admin.settings.errors.phone'),
      v => !v || PHONE_PATTERN.test(v)
    );
  const url = () =>
    text(SITE_SETTINGS_LIMITS.url).test(
      'url',
      () => t('admin.settings.errors.url'),
      v => !v || isHttpsUrl(v)
    );
  const coordinate = (limit: number, other: 'latitude' | 'longitude', key: string) =>
    yup
      .string()
      .trim()
      .default('')
      .test(
        'range',
        () => t(`admin.settings.errors.${key}`),
        v => !v || isNumberIn(v, limit)
      )
      .test(
        'pair',
        () => t('admin.settings.errors.coordinatesPair'),
        function (v) {
          return !!v === !!String(this.parent[other] ?? '').trim();
        }
      );

  return yup.object({
    phone: phone(),
    emergencyPhone: phone(),
    whatsapp: phone(),
    email: text(SITE_SETTINGS_LIMITS.email).test(
      'email',
      () => t('admin.settings.errors.email'),
      v => !v || EMAIL_PATTERN.test(v)
    ),
    officeHours: text(SITE_SETTINGS_LIMITS.text),
    officeHoursEn: text(SITE_SETTINGS_LIMITS.text),
    address: text(SITE_SETTINGS_LIMITS.text),
    addressEn: text(SITE_SETTINGS_LIMITS.text),
    latitude: coordinate(90, 'longitude', 'latitude'),
    longitude: coordinate(180, 'latitude', 'longitude'),
    facebookUrl: url(),
    instagramUrl: url(),
    youtubeUrl: url(),
    appStoreUrl: url(),
    playStoreUrl: url(),
  });
}

function toFormValues(settings: SiteSettingsDto): FormValues {
  const str = (value: string | number | null) => (value === null || value === undefined ? '' : String(value));
  return {
    phone: str(settings.phone),
    emergencyPhone: str(settings.emergencyPhone),
    whatsapp: str(settings.whatsapp),
    email: str(settings.email),
    officeHours: str(settings.officeHours),
    officeHoursEn: str(settings.officeHoursEn),
    address: str(settings.address),
    addressEn: str(settings.addressEn),
    latitude: str(settings.latitude),
    longitude: str(settings.longitude),
    facebookUrl: str(settings.facebookUrl),
    instagramUrl: str(settings.instagramUrl),
    youtubeUrl: str(settings.youtubeUrl),
    appStoreUrl: str(settings.appStoreUrl),
    playStoreUrl: str(settings.playStoreUrl),
  };
}

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="mb-6 rounded-xl border border-gray-200 p-4 md:p-5">
      <legend className="px-2 text-base font-semibold text-gray-800 md:text-lg">{title}</legend>
      {hint && <p className="mb-4 text-sm text-gray-500">{hint}</p>}
      {children}
    </fieldset>
  );
}

export default function SiteSettingsForm({ settings }: { settings: SiteSettingsDto }) {
  const { t } = useTranslation();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const save = useSaveSiteSettings();
  const schema = useMemo(() => buildSchema(t), [t]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: toFormValues(settings),
  });

  const onSubmit = (values: FormValues) => {
    setMessage(null);
    // Empty fields are sent as null: the website and the app hide them.
    const body: Record<string, string | number | null> = {};
    for (const [key, value] of Object.entries(values)) {
      const trimmed = value.trim();
      body[key] = trimmed === '' ? null : key === 'latitude' || key === 'longitude' ? Number(trimmed) : trimmed;
    }
    save.mutate(jsonBody('PUT', body), {
      onSuccess: () => setMessage({ type: 'success', text: t('admin.common.messages.saved') }),
      onError: error => setMessage({ type: 'error', text: t(adminErrorKey(error, { INVALID_SITE_SETTINGS: 'admin.settings.errors.invalid' })) }),
    });
  };

  const label = (field: string) => t(`admin.settings.fields.${field}`);
  const ltrInput = (name: keyof FormValues, type: 'text' | 'tel' | 'email' = 'text', placeholder?: string) => (
    <ControlledInputText
      id={name}
      name={name}
      type={type}
      control={control}
      label={label(name)}
      error={errors[name]}
      dir="ltr"
      placeholder={placeholder}
    />
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl bg-white p-6 shadow-xl md:p-8" noValidate>
      <InfoMessage message={message} onClose={() => setMessage(null)} />
      <p className="mb-6 text-sm text-gray-500">{t('admin.settings.hints.empty')}</p>

      <Section title={t('admin.settings.sections.contact')}>
        {ltrInput('phone', 'tel', '+961 6 000 000')}
        {ltrInput('emergencyPhone', 'tel')}
        {ltrInput('whatsapp', 'tel', '+961 70 000 000')}
        <p className="-mt-3 mb-5 text-sm text-gray-500">{t('admin.settings.hints.whatsapp')}</p>
        {ltrInput('email', 'email')}
      </Section>

      <Section title={t('admin.settings.sections.office')}>
        <ControlledTextArea id="officeHours" name="officeHours" control={control} label={label('officeHours')} error={errors.officeHours} rows={2} />
        <EnglishInput id="officeHoursEn" name="officeHoursEn" control={control} label={label('officeHours')} error={errors.officeHoursEn} rows={2} />
        <ControlledInputText id="address" name="address" control={control} label={label('address')} error={errors.address} />
        <EnglishInput id="addressEn" name="addressEn" control={control} label={label('address')} error={errors.addressEn} />
        <p className="-mt-3 mb-1 text-sm text-gray-500">{t('admin.settings.hints.english')}</p>
      </Section>

      <Section title={t('admin.settings.sections.map')} hint={t('admin.settings.hints.map')}>
        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          {ltrInput('latitude', 'text', '34.6003043')}
          {ltrInput('longitude', 'text', '36.2888408')}
        </div>
      </Section>

      <Section title={t('admin.settings.sections.links')} hint={t('admin.settings.hints.links')}>
        {URL_FIELDS.map(field => (
          <div key={field}>{ltrInput(field, 'text', 'https://')}</div>
        ))}
      </Section>

      <Button type="submit" variant="primary" size="lg" loading={save.isPending} className="w-full sm:w-auto">
        {t('admin.common.save')}
      </Button>
    </form>
  );
}
