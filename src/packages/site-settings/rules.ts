/** Rules of the site settings shared by the API and the admin form (no server imports). */

export const SITE_SETTINGS_LIMITS = { phone: 30, email: 200, text: 300, url: 500 } as const;

/** Digits, spaces, +, -, ( and ); at least one digit. */
export const PHONE_PATTERN = /^(?=.*\d)[\d\s+\-()]+$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** An absolute https:// link. */
export const isHttpsUrl = (value: string): boolean => {
  if (!value.startsWith('https://')) return false;
  try {
    return !!new URL(value).hostname;
  } catch {
    return false;
  }
};
