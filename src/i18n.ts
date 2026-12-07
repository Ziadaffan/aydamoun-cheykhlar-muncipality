import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
// Bundled (not fetched over HTTP) so translations are ready synchronously, on the server too: the server HTML
// then carries the real Arabic page instead of a loading spinner, which is what search engines index.
import ar from '../public/language/ar.json';
import en from '../public/language/en.json';

export const SUPPORTED_LANGUAGES = ['ar', 'en'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: SupportedLanguage = 'ar';
/** localStorage key the chosen language is saved under (also read by the inline script in app/layout.tsx). */
export const LANGUAGE_STORAGE_KEY = 'i18nextLng';

export function languageDirection(language: string | undefined): 'rtl' | 'ltr' {
  return language?.startsWith('en') ? 'ltr' : 'rtl';
}

/** Keeps <html lang dir> in sync with the active language (the server always renders ar/rtl). */
function applyDocumentLanguage(language: string | undefined) {
  if (typeof document === 'undefined') return;
  const lang = language?.startsWith('en') ? 'en' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = languageDirection(lang);
}

/** Remembers the visitor's choice; restored by {@link restoreSavedLanguage} after the first render. */
function saveLanguage(language: string | undefined) {
  try {
    if (language) localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // localStorage unavailable (server, private mode): the choice is just not remembered.
  }
}

/**
 * Switches to the visitor's saved language. Call it in an effect: the server and the first client render are
 * always Arabic, so switching earlier would make the client HTML differ from the server's (hydration error).
 */
export function restoreSavedLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved?.startsWith('en') && !i18n.language.startsWith('en')) void i18n.changeLanguage('en');
  } catch {
    // No saved choice available: stay in Arabic.
  }
}

if (!i18n.isInitialized) {
  i18n.on('languageChanged', language => {
    applyDocumentLanguage(language);
    saveLanguage(language);
  });

  i18n.use(initReactI18next).init({
    resources: {
      ar: { translation: ar },
      en: { translation: en },
    },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    nonExplicitSupportedLngs: true,
    ns: ['translation'],
    defaultNS: 'translation',
    load: 'languageOnly',
    initAsync: false,

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
      bindI18n: 'languageChanged loaded',
      bindI18nStore: 'added removed',
    },
  });
}

export default i18n;
