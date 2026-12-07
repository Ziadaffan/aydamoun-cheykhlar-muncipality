'use client';

import dynamic from 'next/dynamic';

// Leaflet needs `window`: the map loads in the browser only, the rest of the section is server-rendered.
const MapCard = dynamic(() => import('@/packages/common/components/MapCard'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-gray-100" />,
});
import TextSkeleton from '@/packages/village-story/components/TextSkeleton';
import { telHref, useLocalizedSiteSettings, type LocalizedSiteSettings } from '@/packages/site-settings/hooks/useLocalizedSiteSettings';

interface ContactInfo {
  id: string;
  icon: string;
  titleKey: string;
  value: (settings: LocalizedSiteSettings) => string | null;
  /** Link for the value. Linked values (phone, email) are shown left-to-right so they keep their order in RTL. */
  href?: (value: string) => string;
}

const contactInfo: ContactInfo[] = [
  { id: 'timing', icon: '🕒', titleKey: 'home.contact.info.timing.title', value: s => s.officeHours },
  { id: 'phone', icon: '📞', titleKey: 'home.contact.info.phone.title', value: s => s.phone, href: telHref },
  { id: 'emergencyPhone', icon: '🚨', titleKey: 'home.contact.info.emergencyPhone.title', value: s => s.emergencyPhone, href: telHref },
  { id: 'email', icon: '✉️', titleKey: 'home.contact.info.email.title', value: s => s.email, href: value => `mailto:${value}` },
  { id: 'address', icon: '📍', titleKey: 'home.contact.info.address.title', value: s => s.address },
];

interface HomeContactSectionProps {
  t: (key: string) => string;
}

export default function HomeContactSection({ t }: HomeContactSectionProps) {
  // Contact details managed by the admins; a skeleton while loading, the built-in values if the API fails.
  const { settings } = useLocalizedSiteSettings();
  const rows = settings
    ? contactInfo.flatMap(info => {
        const text = info.value(settings);
        return text ? [{ ...info, text }] : [];
      })
    : [];
  const showMap = !settings || !!settings.coordinates;

  return (
    <section className="relative overflow-hidden py-20">
      <div className="relative container mx-auto px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-gray-800 md:text-5xl lg:text-6xl">{t('home.contact.title')}</h2>
            <div className="mx-auto h-1.5 w-32 rounded-full bg-gradient-to-r from-blue-500 to-sky-500"></div>
          </div>

          <div className={`grid grid-cols-1 items-start gap-8 ${showMap ? 'lg:grid-cols-2' : 'mx-auto max-w-2xl'}`}>
            <div className="space-y-6">
              {!settings
                ? Array.from({ length: 3 }, (_, i) => (
                    <div key={i} className="rounded-2xl border border-white/20 bg-white/80 p-6 shadow-xl">
                      <TextSkeleton lines={2} />
                    </div>
                  ))
                : rows.map(info => (
                    <div key={info.id} className="relative">
                      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-blue-400 to-sky-400 opacity-10 blur-sm"></div>
                      <div className="relative rounded-2xl border border-white/20 bg-white/80 p-6 shadow-xl backdrop-blur-sm">
                        <div className="flex items-start gap-4">
                          <div className="text-3xl">{info.icon}</div>
                          <div className="flex-1">
                            <h3 className="mb-2 text-lg font-semibold text-gray-800">{t(info.titleKey)}</h3>
                            <p className="leading-relaxed whitespace-pre-line text-gray-700">
                              {info.href ? (
                                <a href={info.href(info.text)} dir="ltr" className="text-blue-700 hover:underline">
                                  {info.text}
                                </a>
                              ) : (
                                info.text
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>

            {showMap && (
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-blue-400 to-sky-400 opacity-10 blur-sm"></div>
                <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/80 shadow-xl backdrop-blur-sm">
                  <div className="absolute end-6 -top-3 z-10 h-6 w-6 rounded-full bg-gradient-to-r from-blue-500 to-sky-500"></div>
                  {settings?.coordinates ? <MapCard center={settings.coordinates} /> : <div className="h-[400px] animate-pulse bg-gray-200" />}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
