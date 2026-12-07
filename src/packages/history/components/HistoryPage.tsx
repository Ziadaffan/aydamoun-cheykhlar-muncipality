'use client';

import { useTranslation } from 'react-i18next';
import { Eye, Landmark, Target, type LucideIcon } from 'lucide-react';
import StoredImage from '@/packages/common/components/StoredImage';
import TextSkeleton from '@/packages/village-story/components/TextSkeleton';
import { useLocalizedVillageStory } from '@/packages/village-story/hooks/useLocalizedVillageStory';
import HistoryTimeline from './HistoryTimeline';

function ValueCard({ icon: Icon, title, body, tone }: { icon: LucideIcon; title: string; body?: string; tone: string }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/20 bg-white/80 p-6 shadow-lg backdrop-blur-sm">
      <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full ${tone}`} aria-hidden="true">
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="mb-2 text-xl font-bold text-gray-800">{title}</h2>
        {body !== undefined ? <p className="leading-relaxed whitespace-pre-line text-gray-700">{body}</p> : <TextSkeleton lines={3} />}
      </div>
    </div>
  );
}

/** The village's story, like the app's history screen: hero, intro, mission/vision, then the timeline. Texts and photo are admin-managed. */
export default function HistoryPage() {
  const { t } = useTranslation();
  const { story } = useLocalizedVillageStory();

  return (
    <div className="from-mist to-sand min-h-screen bg-gradient-to-r py-8 md:py-12">
      <div className="mx-auto max-w-4xl space-y-10 px-4">
        <header className="relative flex min-h-64 items-end overflow-hidden rounded-3xl bg-gray-300 shadow-xl md:min-h-80">
          {story && <StoredImage src={story.imageUrl} alt="" sizes="(max-width: 896px) 100vw, 896px" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" aria-hidden="true" />
          <div className="text-on-image relative w-full p-6 md:p-10">
            <Landmark className="mb-3 h-8 w-8" aria-hidden />
            {story ? (
              <>
                <h1 className="mb-2 text-3xl font-bold md:text-5xl">{story.title}</h1>
                <p className="text-on-image/90 text-sm md:text-base">{story.tagline}</p>
              </>
            ) : (
              <div className="max-w-md">
                <TextSkeleton lines={2} className="bg-white/40" />
              </div>
            )}
          </div>
        </header>

        <section className="rounded-2xl border border-white/20 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:p-8">
          <h2 className="mb-4 text-2xl font-bold text-blue-600">{t('aboutUs.municipality.villageTitle')}</h2>
          {story ? <p className="text-lg leading-relaxed whitespace-pre-line text-gray-700">{story.description}</p> : <TextSkeleton lines={6} />}
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <ValueCard icon={Target} title={t('aboutUs.municipality.message')} body={story?.mission} tone="bg-blue-100 text-blue-700" />
          <ValueCard icon={Eye} title={t('aboutUs.municipality.vision')} body={story?.vision} tone="bg-green-100 text-green-700" />
        </div>

        <HistoryTimeline />
      </div>
    </div>
  );
}
