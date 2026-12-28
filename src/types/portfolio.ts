export type Language = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'web'
  | 'security'
  | 'ai'
  | 'mobile'
  | 'hardware'
  | 'writing';

export interface ProjectItem {
  id: string;
  title: string;
  titleAr?: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  summaryAr?: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  coverImage?: string;
  coverPreset?: 'cyber' | 'ai' | 'mobile' | 'hardware' | 'obsidian';
  featured?: boolean;
}

export type CertificateDomain =
  | 'security'
  | 'ai'
  | 'web'
  | 'mobile'
  | 'hardware'
  | 'academic';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  imageData?: string;
  domain: CertificateDomain;
  notes?: string;
}

export interface ContactProfile {
  email: string;
  phone: string;
  locationEn: string;
  locationAr: string;
  githubUrl: string;
  linkedinUrl: string;
  xUrl: string;
  websiteUrl: string;
}

export interface PortfolioBackup {
  version: number;
  exportedAt: string;
  projects: ProjectItem[];
  certificates: CertificateItem[];
  contact: ContactProfile;
}
