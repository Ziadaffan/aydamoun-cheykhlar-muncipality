'use client';

import Link from 'next/link';
import { ChevronLeft, Landmark } from 'lucide-react';
import StoredImage from '@/packages/common/components/StoredImage';
import TextSkeleton from '@/packages/village-story/components/TextSkeleton';
import { useLocalizedVillageStory } from '@/packages/village-story/hooks/useLocalizedVillageStory';

type HistoryTeaserCardProps = {
  /** Fixed texts (about-us); the village story's title and teaser when absent (home). */
  title?: string;
  body?: string;
};

/** Photo card leading to /history (home page and about-us), with the village story's photo. */
export default function HistoryTeaserCard({ title, body }: HistoryTeaserCardProps) {
  const { story } = useLocalizedVillageStory();
  const shownTitle = title ?? story?.title;
  const shownBody = body ?? story?.teaser;

  return (
    <Link
      href="/history"
      className="group relative block h-56 overflow-hidden rounded-2xl bg-gray-300 shadow-xl focus-visible:ring-4 focus-visible:ring-blue-400 focus-visible:outline-none md:h-64"
    >
      {story && <StoredImage src={story.imageUrl} alt="" sizes="(max-width: 1024px) 100vw, 1024px" />}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent transition-colors group-hover:from-black/80"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 md:p-7">
        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/90 text-green-700" aria-hidden="true">
          <Landmark className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          {shownTitle !== undefined && shownBody !== undefined ? (
            <>
              <span className="text-on-image block text-xl font-bold md:text-2xl">{shownTitle}</span>
              <span className="text-on-image/90 mt-1 block text-sm md:text-base">{shownBody}</span>
            </>
          ) : (
            <TextSkeleton lines={2} className="bg-white/40" />
          )}
        </span>
        <ChevronLeft
          className="text-on-image h-6 w-6 flex-shrink-0 transition-transform group-hover:-translate-x-1 ltr:rotate-180 ltr:group-hover:translate-x-1"
          aria-hidden
        />
      </div>
    </Link>
  );
}
