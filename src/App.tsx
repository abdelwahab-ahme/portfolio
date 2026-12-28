import { useCallback, useEffect, useState } from 'react';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { FluidBackground } from './components/FluidBackground';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  CertificateItem,
  ContactProfile,
  Language,
  PortfolioBackup,
  ProjectItem,
  ThemeMode,
} from './types/portfolio';
import {
  exportPortfolioBackup,
  loadCertificates,
  loadContact,
  loadLang,
  loadProjects,
  loadTheme,
  saveCertificates,
  saveContact,
  saveLang,
  saveProjects,
  saveTheme,
} from './utils/storage';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadTheme);
  const [lang, setLang] = useState<Language>(loadLang);
  const [projects, setProjects] = useState<ProjectItem[]>(loadProjects);
  const [certificates, setCertificates] = useState<CertificateItem[]>(loadCertificates);
  const [contact, setContact] = useState<ContactProfile>(loadContact);
  const [toast, setToast] = useState<string | null>(null);
  const [addProjectTrigger, setAddProjectTrigger] = useState(0);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    saveLang(lang);
  }, [lang]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleSaveProject = (item: ProjectItem) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === item.id);
      const next = exists ? prev.map((p) => (p.id === item.id ? item : p)) : [item, ...prev];
      const ok = saveProjects(next);
      showToast(
        ok
          ? lang === 'ar'
            ? 'تم حفظ المشروع بنجاح'
            : 'Project saved'
          : lang === 'ar'
          ? 'تم التحديث محلياً (مساحة التخزين ممتلئة)'
          : 'Storage full — try a smaller cover image'
      );
      return next;
    });
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveProjects(next);
      showToast(lang === 'ar' ? 'تم حذف المشروع' : 'Project removed');
      return next;
    });
  };

  const handleSaveCertificate = (item: CertificateItem) => {
    setCertificates((prev) => {
      const exists = prev.some((c) => c.id === item.id);
      const next = exists ? prev.map((c) => (c.id === item.id ? item : c)) : [item, ...prev];
      const ok = saveCertificates(next);
      showToast(
        ok
          ? lang === 'ar'
            ? 'تم حفظ الشهادة بنجاح'
            : 'Certificate saved'
          : lang === 'ar'
          ? 'مساحة التخزين ممتلئة — جرب صورة أصغر'
          : 'Storage full — try a smaller certificate image'
      );
      return next;
    });
  };

  const handleDeleteCertificate = (id: string) => {
    setCertificates((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveCertificates(next);
      showToast(lang === 'ar' ? 'تم حذف الشهادة' : 'Certificate removed');
      return next;
    });
  };

  const handleSaveContact = (next: ContactProfile) => {
    setContact(next);
    saveContact(next);
    showToast(lang === 'ar' ? 'تم تحديث بيانات التواصل' : 'Contact links updated');
  };

  const handleExport = () => {
    exportPortfolioBackup(projects, certificates, contact);
    showToast(lang === 'ar' ? 'تم تنزيل النسخة الاحتياطية' : 'Backup downloaded');
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<PortfolioBackup>;
      if (Array.isArray(parsed.projects)) {
        setProjects(parsed.projects);
        saveProjects(parsed.projects);
      }
      if (Array.isArray(parsed.certificates)) {
        setCertificates(parsed.certificates);
        saveCertificates(parsed.certificates);
      }
      if (parsed.contact && typeof parsed.contact === 'object') {
        setContact(parsed.contact);
        saveContact(parsed.contact);
      }
      showToast(lang === 'ar' ? 'تم استيراد البيانات بنجاح' : 'Backup imported');
    } catch {
      showToast(
        lang === 'ar'
          ? 'ملف النسخة الاحتياطية غير صالح'
          : 'Invalid backup JSON file'
      );
    }
  };

  const handleQuickAdd = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    setAddProjectTrigger((n) => n + 1);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip isolate">
      <FluidBackground theme={theme} />
      <Header lang={lang} />
      <main className="relative z-10">
        <Hero
          lang={lang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onToggleLang={handleToggleLang}
          onQuickAddProject={handleQuickAdd}
        />
        <MarqueeRibbon lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection
          lang={lang}
          projects={projects}
          onSaveProject={handleSaveProject}
          onDeleteProject={handleDeleteProject}
          onExportBackup={handleExport}
          onImportBackup={handleImport}
          addTrigger={addProjectTrigger}
        />
        <CertificatesSection
          lang={lang}
          certificates={certificates}
          onSaveCertificate={handleSaveCertificate}
          onDeleteCertificate={handleDeleteCertificate}
        />
        <DisciplinesSection lang={lang} />
        <ContactSection
          lang={lang}
          contact={contact}
          onSaveContact={handleSaveContact}
        />
      </main>
      <div className="relative z-10">
        <Footer lang={lang} />
      </div>

      {/* Subtle transient confirmation toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-[var(--shadow-elevated)] theme-surface-glass"
          style={{
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
