import type { Metadata } from 'next';
import { Geist, Geist_Mono, Baloo_Bhaijaan_2 } from 'next/font/google';
import { Amiri } from 'next/font/google';
import './globals.css';
import ClientLayout from './layout/ClientLayout';
import { themeBootstrapScript } from '@/packages/common/utils/theme.utils';
import { SITE_URL } from '@/lib/seo';
import { prefetchQueries } from '@/lib/server-data';
import { SiteSettingsService } from '@/packages/site-settings/services/site-settings.service';
import { SITE_SETTINGS_QUERY_KEY } from '@/packages/site-settings/hooks/useSiteSettings';
import type { SiteSettingsDto } from '@/packages/site-settings/types';
import { municipalityStructuredData, toJsonLd } from '@/lib/structured-data';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const amiri = Amiri({
  variable: '--font-amiri',
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
});

const balooBhaijaan2 = Baloo_Bhaijaan_2({
  variable: '--font-baloo-bhaijaan-2',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'بلدية عيدمون شيخلار | Aydamoun Cheykhlar Municipality',
    template: '%s | Aydamoun Cheykhlar Municipality',
  },
  description:
    'الموقع الرسمي لبلدية عيدمون شيخلار في عكار، لبنان. Official website of Aydamoun Cheykhlar Municipality in Akkar, Lebanon, with local services and community information.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ar_LB',
    siteName: 'بلدية عيدمون شيخلار',
    title: 'بلدية عيدمون شيخلار | Aydamoun Cheykhlar Municipality',
    description: 'الموقع الرسمي لبلدية عيدمون شيخلار في عكار، لبنان. Official website of Aydamoun Cheykhlar Municipality in Lebanon.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// 'i18nextLng' = LANGUAGE_STORAGE_KEY in src/i18n.ts (not imported: that module is client-side).
const languageBootstrapScript = `try{var l=localStorage.getItem('i18nextLng');if(l&&l.indexOf('en')===0){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}`;

// Pages are rebuilt at most every minute with fresh data (see src/lib/server-data.tsx).
export const revalidate = 60;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Contact details and social links: shown in the footer and given to search engines, on every page.
  let settings: SiteSettingsDto | null = null;
  try {
    settings = await SiteSettingsService.instance().get();
  } catch (error) {
    // The footer then loads them in the browser; the structured data goes without them.
    console.error('Loading the site settings failed:', error);
  }
  const siteData = await prefetchQueries(settings ? [{ queryKey: [...SITE_SETTINGS_QUERY_KEY], load: async () => settings }] : []);

  return (
    // The server always renders Arabic/RTL; the inline script switches lang/dir before first paint when the
    // visitor chose English (i18next caches the choice in localStorage), so there is no RTL→LTR flash.
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageBootstrapScript }} />
        {/* Light/dark: sets the `dark` class on <html> before paint (no flash) and follows OS changes on "system". */}
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
        <meta
          name="keywords"
          content="بلدية عيدمون شيخلار, عيدمون شيخلار, بلدية عيدمون, شيخلار, خدمات بلدية عيدمون, بلدية شيخلار الرسمية, خدمات المواطنين في عيدمون, بلدية عيدمون شيخلار الرسمية, خدمات بلدية عيدمون شيخلار, municipality services, Aydamoun Cheykhlar, Aydamoun Cheykhlar Municipality, Aydamoun municipality, Cheykhlar municipality"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(municipalityStructuredData(settings)) }} />
        <meta name="google-site-verification" content="jbv3hYwCYoalgc0zsI2HwrSuGi3H9g_cbpvjHQDawVE" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${amiri.variable} ${balooBhaijaan2.variable} antialiased`}>
        <ClientLayout dehydratedState={siteData}>{children}</ClientLayout>
      </body>
    </html>
  );
}
