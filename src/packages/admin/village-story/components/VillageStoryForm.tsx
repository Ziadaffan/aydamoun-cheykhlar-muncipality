'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import ControlledInputText from '@/packages/common/components/form/ControlledInputText';
import ControlledTextArea from '@/packages/common/components/form/ControlledTextArea';
import InfoMessage from '@/packages/common/components/form/InfoMessage';
import Button from '@/packages/common/components/Button';
import { validationMessages } from '@/packages/common/validation/common.validation';
import type { VillageStoryDto } from '@/packages/village-story/types';
import AdminImageField from '../../common/AdminImageField';
import { EnglishInput, EnglishSection } from '../../common/EnglishFields';
import { imageFormBody } from '../../common/adminApi';
import { adminErrorKey, optionalImageSchema } from '../../common/imageValidation';
import { useSaveVillageStory } from '../villageStoryAdmin';

const SHORT = 200;
const LONG = 10000;

const arabic = (label: string, max: number) =>
  yup.string().trim().max(max, validationMessages.maxLength(label, max)).required(validationMessages.required(label));
const english = (label: string, max: number) =>
  yup
    .string()
    .trim()
    .max(max, validationMessages.maxLength(`${label} بالإنجليزية`, max))
    .default('');

const schema = yup.object({
  title: arabic('العنوان', SHORT),
  tagline: arabic('السطر التعريفي', SHORT),
  teaser: arabic('النبذة القصيرة', SHORT),
  description: arabic('التعريف بالبلدة', LONG),
  mission: arabic('الرسالة', LONG),
  vision: arabic('الرؤية', LONG),
  titleEn: english('العنوان', SHORT),
  taglineEn: english('السطر التعريفي', SHORT),
  teaserEn: english('النبذة القصيرة', SHORT),
  descriptionEn: english('التعريف بالبلدة', LONG),
  missionEn: english('الرسالة', LONG),
  visionEn: english('الرؤية', LONG),
  image: optionalImageSchema(),
});

type FormValues = yup.InferType<typeof schema>;

export default function VillageStoryForm({ story }: { story: VillageStoryDto }) {
  const { t } = useTranslation();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  // The saved photo (updated after each save) and a key to clear the file input.
  const [currentImage, setCurrentImage] = useState(story.imageUrl);
  const [imageInputKey, setImageInputKey] = useState(0);
  const save = useSaveVillageStory();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      title: story.title,
      tagline: story.tagline,
      teaser: story.teaser,
      description: story.description,
      mission: story.mission,
      vision: story.vision,
      titleEn: story.titleEn ?? '',
      taglineEn: story.taglineEn ?? '',
      teaserEn: story.teaserEn ?? '',
      descriptionEn: story.descriptionEn ?? '',
      missionEn: story.missionEn ?? '',
      visionEn: story.visionEn ?? '',
      image: null,
    },
  });

  const onSubmit = ({ image, ...texts }: FormValues) => {
    setMessage(null);
    save.mutate(imageFormBody('PUT', texts, image), {
      onSuccess: saved => {
        setCurrentImage(saved.imageUrl);
        setValue('image', null);
        setImageInputKey(key => key + 1);
        setMessage({ type: 'success', text: t('admin.common.messages.saved') });
      },
      onError: error => setMessage({ type: 'error', text: t(adminErrorKey(error)) }),
    });
  };

  const label = (field: string) => t(`admin.villageStory.fields.${field}`);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl bg-white p-6 shadow-xl md:p-8" noValidate>
      <InfoMessage message={message} onClose={() => setMessage(null)} />

      <ControlledInputText id="title" name="title" control={control} label={label('title')} error={errors.title} required />
      <ControlledInputText id="tagline" name="tagline" control={control} label={label('tagline')} error={errors.tagline} required />
      <p className="-mt-3 mb-5 text-sm text-gray-500">{t('admin.villageStory.hints.tagline')}</p>
      <ControlledInputText id="teaser" name="teaser" control={control} label={label('teaser')} error={errors.teaser} required />
      <p className="-mt-3 mb-5 text-sm text-gray-500">{t('admin.villageStory.hints.teaser')}</p>
      <ControlledTextArea
        id="description"
        name="description"
        control={control}
        label={label('description')}
        error={errors.description}
        rows={12}
        required
      />
      <p className="-mt-3 mb-5 text-sm text-gray-500">{t('admin.villageStory.hints.description')}</p>
      <ControlledTextArea id="mission" name="mission" control={control} label={label('mission')} error={errors.mission} rows={4} required />
      <ControlledTextArea id="vision" name="vision" control={control} label={label('vision')} error={errors.vision} rows={4} required />

      <EnglishSection>
        <EnglishInput id="titleEn" name="titleEn" control={control} label={label('title')} error={errors.titleEn} />
        <EnglishInput id="taglineEn" name="taglineEn" control={control} label={label('tagline')} error={errors.taglineEn} />
        <EnglishInput id="teaserEn" name="teaserEn" control={control} label={label('teaser')} error={errors.teaserEn} />
        <EnglishInput id="descriptionEn" name="descriptionEn" control={control} label={label('description')} error={errors.descriptionEn} rows={12} />
        <EnglishInput id="missionEn" name="missionEn" control={control} label={label('mission')} error={errors.missionEn} rows={4} />
        <EnglishInput id="visionEn" name="visionEn" control={control} label={label('vision')} error={errors.visionEn} rows={4} />
      </EnglishSection>

      <AdminImageField
        key={imageInputKey}
        control={control}
        label={label('image')}
        currentImage={currentImage}
        error={errors.image as any}
        allowRemove={false}
      />
      <p className="-mt-3 mb-6 text-sm text-gray-500">{t('admin.villageStory.hints.image')}</p>

      <Button type="submit" variant="primary" size="lg" loading={save.isPending} className="w-full sm:w-auto">
        {t('admin.common.save')}
      </Button>
    </form>
  );
}
