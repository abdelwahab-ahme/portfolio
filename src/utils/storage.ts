import {
  DEFAULT_CERTIFICATES,
  DEFAULT_CONTACT,
  DEFAULT_PROJECTS,
} from '../data/defaults';
import {
  CertificateItem,
  ContactProfile,
  Language,
  PortfolioBackup,
  ProjectItem,
  ThemeMode,
} from '../types/portfolio';

const KEYS = {
  theme: 'AG_portfolio_theme',
  lang: 'AG_portfolio_lang',
  projects: 'AG_portfolio_projects_v1',
  certs: 'AG_portfolio_certs_v1',
  contact: 'AG_portfolio_contact_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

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
    // Ignore storage quota errors
  }
}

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
    // Ignore storage quota errors
  }
}

export function loadProjects(): ProjectItem[] {
  const data = safeRead<ProjectItem[]>(KEYS.projects, DEFAULT_PROJECTS);
  return Array.isArray(data) && data.length > 0 ? data : DEFAULT_PROJECTS;
}

export function saveProjects(projects: ProjectItem[]): boolean {
  try {
    localStorage.setItem(KEYS.projects, JSON.stringify(projects));
    return true;
  } catch {
    return false;
  }
}

export function loadCertificates(): CertificateItem[] {
  const data = safeRead<CertificateItem[]>(KEYS.certs, DEFAULT_CERTIFICATES);
  return Array.isArray(data) ? data : [];
}

export function saveCertificates(certs: CertificateItem[]): boolean {
  try {
    localStorage.setItem(KEYS.certs, JSON.stringify(certs));
    return true;
  } catch {
    return false;
  }
}

export function loadContact(): ContactProfile {
  return safeRead<ContactProfile>(KEYS.contact, DEFAULT_CONTACT);
}

export function saveContact(contact: ContactProfile): boolean {
  try {
    localStorage.setItem(KEYS.contact, JSON.stringify(contact));
    return true;
  } catch {
    return false;
  }
}

/**
 * Downscales uploaded images before saving to localStorage so certificates
 * and project covers remain crisp without exhausting browser storage quota.
 */
export function compressImageFile(file: File, maxDimension = 1280, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid image data.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function exportPortfolioBackup(
  projects: ProjectItem[],
  certificates: CertificateItem[],
  contact: ContactProfile
): void {
  const payload: PortfolioBackup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    projects,
    certificates,
    contact,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `Abdelwahab-Hagag-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function sanitizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isSafeDisplayUrl(raw: string): boolean {
  if (!raw) return false;
  return /^(https?:\/\/|mailto:|\/src\/assets\/|data:image\/)/i.test(raw.trim());
}
