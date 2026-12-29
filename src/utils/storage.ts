
import {
  Language,
  ThemeMode,
} from '../types/portfolio';

const KEYS = {
  theme: 'AG_portfolio_theme',
  lang: 'AG_portfolio_lang',
} as const;

// Theme: save each visitor's preference on their own device.
export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(KEYS.theme);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(KEYS.theme, theme);
  } catch {
    // Ignore storage errors.
  }
}

// Language: save each visitor's preference on their own device.
export function loadLang(): Language {
  try {
    const saved = localStorage.getItem(KEYS.lang);
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

export function saveLang(lang: Language): void {
  try {
    localStorage.setItem(KEYS.lang, lang);
  } catch {
    // Ignore storage errors.
  }
}

// Allow only trusted display URL formats.
export function isSafeDisplayUrl(raw: string): boolean {
  if (!raw) return false;

  return /^(https?:\/\/|mailto:|\/images\/|\/src\/assets\/|data:image\/)/i.test(
    raw.trim()
  );
}
