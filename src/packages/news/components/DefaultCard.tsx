import Image from 'next/image';
import { categoryColors, useNewsCategoryLabel, useRelativeDate } from '@/packages/news/utils/news.utils';
import { useLocalized } from '@/lib/localized';
import { newsImageLoader, newsImageSrc } from '@/packages/news/utils/newsImage.utils';
import { News } from '@/packages/news/types/news.types';
import Button from '@/packages/common/components/Button';
import { TFunction } from 'i18next';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { NewsFleshesImage } from '@/packages/common/components/NewsFleshImage';
import { ImageIndicators } from '@/packages/common/components/ImageIndicators';
import { useAuth } from '@/packages/common/hooks/useAuth';
import { useDeleteNews } from '@/packages/news/hooks/useDeteleNews';
import { textPreview } from '@/packages/common/utils/text.utils';
type DefaultCardProps = {
  news: News;
  t: TFunction;
};

export const DefaultCard = ({ news, t }: DefaultCardProps) => {
  const loc = useLocalized();
  const categoryLabel = useNewsCategoryLabel();
  const relativeDate = useRelativeDate();
  const title = loc(news.title, news.titleEn);
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { role } = useAuth();
  const { mutate: deleteNews, isPending } = useDeleteNews();
  const hasMultipleImages = news.imageUrl && news.imageUrl.length > 1;
  const currentImage = newsImageSrc(news.imageUrl?.[currentImageIndex]);

  const nextImage = () => {
    if (hasMultipleImages) {
      setCurrentImageIndex(prev => (prev + 1) % news.imageUrl!.length);
    }
  };

  const prevImage = () => {
    if (hasMultipleImages) {
      setCurrentImageIndex(prev => (prev - 1 + news.imageUrl!.length) % news.imageUrl!.length);
    }
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-48 flex-shrink-0 overflow-hidden bg-gray-100">
        <Image
          src={currentImage}
          loader={newsImageLoader(currentImage)}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {hasMultipleImages && <NewsFleshesImage nextImage={nextImage} prevImage={prevImage} />}

        {/* Image Indicators - Only show if multiple images */}
        {hasMultipleImages && <ImageIndicators currentImageIndex={currentImageIndex} news={news} setCurrentImageIndex={setCurrentImageIndex} />}

        {/* Category Badge */}
        <div className="absolute start-4 top-4">
          <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${categoryColors[news.category]}`}>
            {categoryLabel(news.category)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center text-sm text-gray-500">
          <svg className="me-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          {news.author}
          <span className="mx-2">•</span>
          <time dateTime={new Date(news.createdAt).toISOString()} suppressHydrationWarning>
            {relativeDate(news.createdAt)}
          </time>
        </div>

        <h3 className="mb-3 line-clamp-2 text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">{title}</h3>

        <p className="mb-4 line-clamp-3 leading-relaxed text-gray-600">{textPreview(loc(news.content, news.contentEn))}</p>

        {/* Tags */}
        {news.tags.length > 0 && (
          <div className="mb-4 flex max-h-7 flex-wrap gap-2 overflow-hidden">
            {news.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Spacer to push buttons to bottom */}
        <div className="flex-1"></div>

        {/* Read More Button */}
        <div className="flex flex-wrap justify-center gap-3">
          <div>
            <Button variant="primary" size="md" onClick={() => router.push(`/news/${news.id}`)}>
              {t('news.page.readMore')}
            </Button>
          </div>
          {role == 'ADMIN' && (
            <>
              <div>
                <Button variant="warning" size="md" onClick={() => router.push(`/news/${news.id}/edit`)}>
                  {t('news.page.updateNews')}
                </Button>
              </div>
              <div>
                <Button variant="danger" size="md" onClick={() => deleteNews(news.id)} loading={isPending}>
                  {t('news.page.deleteNews')}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
