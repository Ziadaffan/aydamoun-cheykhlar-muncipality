import HistoryTeaserCard from '@/packages/history/components/HistoryTeaserCard';

/** "Our village's story": a photo card leading to /history, like the app's home screen (title, teaser and photo from the admins). */
export default function HomeHistoryTeaser() {
  return (
    <section className="px-4 pt-16">
      <div className="mx-auto max-w-7xl">
        <HistoryTeaserCard />
      </div>
    </section>
  );
}
