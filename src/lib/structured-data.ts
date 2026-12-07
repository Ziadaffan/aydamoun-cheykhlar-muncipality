import { SITE_URL } from '@/lib/seo';
import type { SiteSettingsDto } from '@/packages/site-settings/types';

/** The municipality's official names: one spelling everywhere ("Cheykhlar", as in the domain and on Facebook). */
export const SITE_NAME_AR = 'بلدية عيدمون شيخلار';
export const SITE_NAME_EN = 'Aydamoun Cheykhlar Municipality';

const present = (value: string | null | undefined): value is string => !!value?.trim();

/**
 * schema.org data for every page: tells search engines this is the official website of the municipality,
 * and links it to its social pages (from the admin's site settings, so a newly set link shows up here too).
 */
export function municipalityStructuredData(settings: SiteSettingsDto | null) {
  // Contact details only once an admin has saved them: the built-in values (updatedAt null) are placeholders.
  const saved = settings?.updatedAt ? settings : null;
  const sameAs = [settings?.facebookUrl, settings?.instagramUrl, settings?.youtubeUrl].filter(present).map(url => url.trim());

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GovernmentOrganization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME_AR,
        alternateName: [SITE_NAME_EN, 'Municipality of Aydamoun Cheykhlar', 'بلدية عيدمون – شيخلار'],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/images/logo.png`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Aydamoun',
          addressRegion: 'Akkar',
          addressCountry: 'LB',
        },
        ...(present(saved?.phone) && { telephone: saved.phone.trim() }),
        ...(present(saved?.email) && { email: saved.email.trim() }),
        ...(sameAs.length > 0 && { sameAs }),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME_AR,
        alternateName: SITE_NAME_EN,
        url: `${SITE_URL}/`,
        inLanguage: ['ar', 'en'],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

/** JSON for a <script type="application/ld+json">, with `<` escaped so a value can't close the script tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
