import i18n from '@/i18n';

/**
 * Dates and times are shown in the municipality's time zone, on the server and in every browser: the same
 * text in the server HTML and on the page (no hydration mismatch), whatever the visitor's or host's zone.
 */
export const SITE_TIME_ZONE = 'Asia/Beirut';

/**
 * Intl locale for dates on the site: English when the visitor chose English, Lebanese Arabic otherwise.
 * Without `language`, follows i18next (not <html lang>, which switches before the first render matches it).
 */
export const dateLocale = (language?: string): string => {
  const lang = language ?? i18n.language;
  return lang?.startsWith('en') ? 'en-GB' : 'ar-LB';
};

/**
 * Date + time in the site language and time zone. Without `language`, the active i18next language
 * (Arabic on the server and in the first render).
 */
export const formatDate = (date: Date | string, language?: string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat(dateLocale(language), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: SITE_TIME_ZONE,
  }).format(dateObj);
};
