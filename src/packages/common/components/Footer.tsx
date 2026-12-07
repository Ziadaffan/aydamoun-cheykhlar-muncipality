import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { telHref, useLocalizedSiteSettings, whatsappHref } from '@/packages/site-settings/hooks/useLocalizedSiteSettings';

const ICONS = {
  facebook:
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.413.56.218.96.478 1.38.898.42.42.68.82.898 1.38.164.422.36 1.057.413 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.413 2.227a3.71 3.71 0 0 1-.898 1.38c-.42.42-.82.68-1.38.898-.422.164-1.057.36-2.227.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.413a3.71 3.71 0 0 1-1.38-.898 3.71 3.71 0 0 1-.898-1.38c-.164-.422-.36-1.057-.413-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.413-2.227.218-.56.478-.96.898-1.38.42-.42.82-.68 1.38-.898.422-.164 1.057-.36 2.227-.413 1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 5.775.13 4.903.333 4.14.63a5.88 5.88 0 0 0-2.126 1.384A5.88 5.88 0 0 0 .63 4.14C.333 4.903.13 5.775.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.058 1.278.261 2.15.558 2.913a5.88 5.88 0 0 0 1.384 2.126A5.88 5.88 0 0 0 4.14 23.37c.763.297 1.635.5 2.913.558C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c1.278-.058 2.15-.261 2.913-.558a5.88 5.88 0 0 0 2.126-1.384 5.88 5.88 0 0 0 1.384-2.126c.297-.763.5-1.635.558-2.913.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.058-1.278-.261-2.15-.558-2.913a5.88 5.88 0 0 0-1.384-2.126A5.88 5.88 0 0 0 19.86.63C19.097.333 18.225.13 16.947.072 15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  youtube:
    'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  whatsapp:
    'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z',
} as const;

const LINK_CLASS = 'text-on-image/80 transition-colors duration-200 hover:text-on-image';

export default function Footer() {
  const { t } = useTranslation();
  // Contact details and links managed by the admins: shown once loaded, only those that are set.
  const { settings } = useLocalizedSiteSettings();

  const socials = settings
    ? (
        [
          ['facebook', settings.facebookUrl],
          ['instagram', settings.instagramUrl],
          ['youtube', settings.youtubeUrl],
          ['whatsapp', settings.whatsapp && whatsappHref(settings.whatsapp)],
        ] as const
      ).filter((entry): entry is readonly [keyof typeof ICONS, string] => !!entry[1])
    : [];
  const stores = settings
    ? (
        [
          ['appStore', settings.appStoreUrl],
          ['googlePlay', settings.playStoreUrl],
        ] as const
      ).filter((entry): entry is readonly ['appStore' | 'googlePlay', string] => !!entry[1])
    : [];

  return (
    <footer className="bg-footer text-on-image mt-auto py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-4 md:mb-0">
            <h3 className="text-center text-lg font-bold md:text-start">{t('footer.title')}</h3>
            {(settings?.phone || settings?.email) && (
              <div className="mt-2 flex flex-col items-center gap-1 text-sm md:flex-row md:items-start md:gap-4">
                {settings.phone && (
                  <a href={telHref(settings.phone)} dir="ltr" className={LINK_CLASS}>
                    {settings.phone}
                  </a>
                )}
                {settings.email && (
                  <a href={`mailto:${settings.email}`} dir="ltr" className={LINK_CLASS}>
                    {settings.email}
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-6">
            <Link href="/privacy-policy" className={LINK_CLASS}>
              {t('footer.privacyPolicy')}
            </Link>
            <Link href="/terms-of-use" className={LINK_CLASS}>
              {t('footer.termsOfUse')}
            </Link>

            {socials.length > 0 && (
              <div className="flex items-center gap-4">
                {socials.map(([name, href]) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={t(`footer.social.${name}`)} className={LINK_CLASS}>
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={ICONS[name]} />
                    </svg>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {stores.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {stores.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-on-image/30 text-on-image/90 hover:border-on-image hover:text-on-image rounded-lg border px-4 py-2 text-sm transition-colors duration-200"
              >
                {t(`footer.stores.${name}`)}
              </a>
            ))}
          </div>
        )}

        <div className="border-on-image/15 mt-6 border-t pt-6 text-center">
          <p className="text-on-image/70 text-sm">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  );
}
