import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FolderGit2,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { COVER_IMAGES, UI_COPY } from '../data/defaults';
import { Language, ProjectCategory, ProjectItem } from '../types/portfolio';
import {
  compressImageFile,
  isSafeDisplayUrl,
  sanitizeExternalUrl,
} from '../utils/storage';
import { PortfolioModal } from './PortfolioModal';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectItem[];
  onSaveProject: (project: ProjectItem) => void;
  onDeleteProject: (id: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  addTrigger: number;
}

const PRESET_OPTIONS: { id: NonNullable<ProjectItem['coverPreset']>; label: string }[] = [
  { id: 'cyber', label: 'Vault' },
  { id: 'ai', label: 'Obsidian' },
  { id: 'mobile', label: 'Basalt' },
  { id: 'hardware', label: 'Silicon' },
  { id: 'obsidian', label: 'Minimal' },
];

function ProjectCover({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src =
    project.coverImage && isSafeDisplayUrl(project.coverImage)
      ? project.coverImage
      : project.coverPreset && project.coverPreset !== 'obsidian'
      ? COVER_IMAGES[project.coverPreset]
      : '';

  if (!src || failed) {
    return (
      <div
        className={`flex items-end justify-between bg-gradient-to-br from-[#0d111a] via-[#131926] to-[#0a1929] p-6 ${className}`}
      >
        <span className="font-display text-lg font-semibold text-slate-100/90">
          {project.title}
        </span>
        <span className="font-mono-tabular text-xs text-sky-300/80">
          {project.year}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={project.title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

const EMPTY_FORM: Omit<ProjectItem, 'id'> = {
  title: '',
  titleAr: '',
  category: 'web',
  year: String(new Date().getFullYear()),
  summary: '',
  summaryAr: '',
  stack: [],
  liveUrl: '',
  repoUrl: '',
  coverImage: '',
  coverPreset: 'cyber',
};

export function ProjectsSection({
  lang,
  projects,
  onSaveProject,
  onDeleteProject,
  onExportBackup,
  onImportBackup,
  addTrigger,
}: ProjectsSectionProps) {
  const copy = UI_COPY[lang].projects;
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ProjectItem, 'id'>>(EMPTY_FORM);
  const [stackInput, setStackInput] = useState('');
  const [formError, setFormError] = useState('');
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [lastTrigger, setLastTrigger] = useState(0);
  const importRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  if (addTrigger !== lastTrigger) {
    setLastTrigger(addTrigger);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setStackInput('');
    setFormError('');
    setEditorOpen(true);
  }

  const tabs: { id: 'all' | ProjectCategory; label: string }[] = [
    { id: 'all', label: copy.tabs.all },
    { id: 'web', label: copy.tabs.web },
    { id: 'security', label: copy.tabs.security },
    { id: 'ai', label: copy.tabs.ai },
    { id: 'mobile', label: copy.tabs.mobile },
    { id: 'hardware', label: copy.tabs.hardware },
    { id: 'writing', label: copy.tabs.writing },
  ];

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setStackInput('');
    setFormError('');
    setEditorOpen(true);
  };

  const openEdit = (proj: ProjectItem) => {
    setEditingId(proj.id);
    setForm({
      title: proj.title,
      titleAr: proj.titleAr ?? '',
      category: proj.category,
      year: proj.year,
      summary: proj.summary,
      summaryAr: proj.summaryAr ?? '',
      stack: proj.stack,
      liveUrl: proj.liveUrl,
      repoUrl: proj.repoUrl,
      coverImage: proj.coverImage ?? '',
      coverPreset: proj.coverPreset ?? 'cyber',
      featured: proj.featured,
    });
    setStackInput(proj.stack.join(', '));
    setFormError('');
    setDetailProject(null);
    setEditorOpen(true);
  };

  const handleCoverUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1280, 0.8);
      setForm((prev) => ({ ...prev, coverImage: dataUrl }));
      setFormError('');
    } catch {
      setFormError(
        lang === 'ar'
          ? 'تعذر قراءة ملف الصورة. جرب PNG أو JPG.'
          : 'Unable to read image file. Please try PNG, JPG, or WebP.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError(
        lang === 'ar' ? 'يرجى إدخال عنوان المشروع.' : 'Please enter a project title.'
      );
      return;
    }

    const parsedStack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSaveProject({
      ...form,
      id: editingId ?? `proj-${Date.now()}`,
      title: form.title.trim(),
      titleAr: form.titleAr?.trim() || undefined,
      summary: form.summary.trim() || form.title.trim(),
      summaryAr: form.summaryAr?.trim() || undefined,
      year: form.year.trim() || String(new Date().getFullYear()),
      stack: parsedStack.length > 0 ? parsedStack : [copy.tabs[form.category]],
      liveUrl: sanitizeExternalUrl(form.liveUrl),
      repoUrl: sanitizeExternalUrl(form.repoUrl),
      coverImage: form.coverImage?.trim() || undefined,
    });
    setEditorOpen(false);
  };

  return (
    <section
      id="projects"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p
                className="font-mono-tabular text-xs font-medium"
                style={{ color: 'var(--accent-primary)' }}
              >
                {copy.index}
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.title}
              </h2>
              <p
                className="mt-4 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.lead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* <button
                type="button"
                onClick={openAdd}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Plus className="h-4 w-4" />
                <span>{copy.addBtn}</span>
              </button> 
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors hover:opacity-80"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <Download className="h-3.5 w-3.5" />
                <span>{copy.exportBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors hover:opacity-80"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{copy.importBtn}</span>
              </button>*/}
              <input
                ref={importRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onImportBackup(file);
                  e.target.value = '';
                }}
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-1 rounded-xl border p-1 w-fit max-w-full" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {visibleProjects.length === 0 ? (
          <div
            className="mt-10 rounded-2xl border p-12 text-center theme-surface"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {copy.empty}
            </p>
            {/* <button
              type="button"
              onClick={openAdd}
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Plus className="h-4 w-4" />
              <span>{copy.addBtn}</span>
            </button> */}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const displayTitle =
                lang === 'ar' && project.titleAr ? project.titleAr : project.title;
              const displaySummary =
                lang === 'ar' && project.summaryAr ? project.summaryAr : project.summary;
              const hasLive = Boolean(project.liveUrl && isSafeDisplayUrl(project.liveUrl));
              const hasRepo = Boolean(project.repoUrl && isSafeDisplayUrl(project.repoUrl));

              return (
                <Reveal key={project.id} delayMs={Math.min(idx * 60, 220)}>
                  <article
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border theme-surface"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setDetailProject(project)}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-[#0a0c12] text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ outlineColor: 'var(--accent-primary)' }}
                    >
                      <ProjectCover project={project} className="h-full w-full" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 font-mono-tabular text-xs font-medium text-slate-200/90">
                        {copy.tabs[project.category]} · {project.year}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3
                          className="font-display text-xl font-semibold tracking-tight"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {displayTitle}
                        </h3>
                        <p
                          className="mt-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {displaySummary}
                        </p>
                        <p
                          className="mt-4 text-xs font-medium"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {project.stack.join(' · ')}
                        </p>
                      </div>

                      <div
                        className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                          {hasLive ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              <span>{copy.liveLink}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              // onClick={() => openEdit(project)}
                              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>{copy.linkPending}</span>
                            </button>
                          )}
                          {hasRepo && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              <FolderGit2 className="h-3.5 w-3.5" />
                              <span>{copy.repoLink}</span>
                            </a>
                          )}
                        </div>

                        {/* <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(project)}
                            aria-label={`${copy.edit} ${displayTitle}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:opacity-80"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {confirmDeleteId === project.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteProject(project.id);
                                setConfirmDeleteId(null);
                              }}
                              className="inline-flex h-9 items-center rounded-lg bg-rose-600 px-2.5 text-xs font-semibold text-white hover:bg-rose-500"
                            >
                              {lang === 'ar' ? 'تأكيد' : 'Confirm'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(project.id)}
                              aria-label={`${copy.delete} ${displayTitle}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:text-rose-500"
                              style={{
                                borderColor: 'var(--border-hairline)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div> */}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Add / Edit Project Modal */}
      <PortfolioModal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={
          editingId
            ? lang === 'ar'
              ? 'تعديل بيانات المشروع'
              : 'Edit Project'
            : lang === 'ar'
            ? 'إضافة مشروع جديد'
            : 'Add Project Link'
        }
        subtitle={
          lang === 'ar'
            ? 'تُحفظ التغييرات فوراً في متصفحك مع إمكانية تصدير نسخة احتياطية.'
            : 'Changes persist instantly in your browser and can be exported anytime.'
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-500">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'اسم المشروع (إنجليزي أو عام) *' : 'Project Title *'}
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. SecureScan Web Auditor"
                className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'الاسم بالعربية (اختياري)' : 'Arabic Title (Optional)'}
              <input
                type="text"
                dir="rtl"
                value={form.titleAr}
                onChange={(e) => setForm((p) => ({ ...p, titleAr: e.target.value }))}
                placeholder="اختياري للعرض العربي"
                className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'التصنيف' : 'Category'}
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((p) => ({ ...p, category: e.target.value as ProjectCategory }))
                }
                className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <option value="web">{copy.tabs.web}</option>
                <option value="security">{copy.tabs.security}</option>
                <option value="ai">{copy.tabs.ai}</option>
                <option value="mobile">{copy.tabs.mobile}</option>
                <option value="hardware">{copy.tabs.hardware}</option>
                <option value="writing">{copy.tabs.writing}</option>
              </select>
            </label>
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'السنة' : 'Year'}
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                placeholder="2026"
                className="font-mono-tabular mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'رابط المشروع المباشر' : 'Live Demo URL'}
              <input
                type="text"
                value={form.liveUrl}
                onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))}
                placeholder="https://your-project.com"
                className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'رابط GitHub / الكود' : 'GitHub / Repository URL'}
              <input
                type="text"
                value={form.repoUrl}
                onChange={(e) => setForm((p) => ({ ...p, repoUrl: e.target.value }))}
                placeholder="https://github.com/username/repo"
                className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          </div>

          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'ar' ? 'التقنيات المستخدمة (مفصولة بفاصلة)' : 'Tech Stack (comma-separated)'}
            <input
              type="text"
              value={stackInput}
              onChange={(e) => setStackInput(e.target.value)}
              placeholder="Next.js, Node.js, SQL, Cybersecurity"
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'ar' ? 'وصف المشروع' : 'Short Summary'}
            <textarea
              rows={3}
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              placeholder={
                lang === 'ar'
                  ? 'اشرح بإيجاز ما يفعله المشروع وأبرز ما بنيته فيه.'
                  : 'Briefly describe what the project solves and your role.'
              }
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          <div>
            <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'صورة الغلاف أو النمط الجاهز' : 'Cover Image or Noir Preset'}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {PRESET_OPTIONS.map((preset) => {
                const selected = !form.coverImage && form.coverPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      setForm((p) => ({ ...p, coverImage: '', coverPreset: preset.id }))
                    }
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                    style={{
                      borderColor: selected
                        ? 'var(--accent-primary)'
                        : 'var(--border-hairline)',
                      backgroundColor: selected ? 'var(--accent-subtle)' : 'transparent',
                      color: selected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'رفع صورة' : 'Upload Image'}</span>
              </button>
              <input
                ref={coverInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleCoverUpload}
              />
            </div>
            <input
              type="text"
              value={form.coverImage?.startsWith('data:') ? '' : form.coverImage}
              onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))}
              placeholder={
                form.coverImage?.startsWith('data:')
                  ? lang === 'ar'
                    ? 'تم رفع صورة بنجاح'
                    : 'Custom image uploaded'
                  : 'https://... (optional cover image URL)'
              }
              className="mt-2.5 w-full rounded-lg border bg-transparent px-3.5 py-2 text-xs outline-none focus:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="rounded-lg border px-4 py-2 text-xs font-semibold"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              {lang === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="rounded-lg px-5 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-contrast)',
              }}
            >
              {lang === 'ar' ? 'حفظ المشروع' : 'Save Project'}
            </button>
          </div>
        </form>
      </PortfolioModal>

      {/* Project Lightbox Viewer */}
      <PortfolioModal
        open={Boolean(detailProject)}
        onClose={() => setDetailProject(null)}
        title={
          detailProject
            ? lang === 'ar' && detailProject.titleAr
              ? detailProject.titleAr
              : detailProject.title
            : ''
        }
        subtitle={
          detailProject
            ? `${copy.tabs[detailProject.category]} · ${detailProject.year}`
            : undefined
        }
        size="xl"
      >
        {detailProject && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border aspect-[16/9]" style={{ borderColor: 'var(--border-hairline)' }}>
              <ProjectCover project={detailProject} className="h-full w-full" />
            </div>
            <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' && detailProject.summaryAr
                ? detailProject.summaryAr
                : detailProject.summary}
            </p>
            <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {detailProject.stack.join(' · ')}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex flex-wrap items-center gap-3">
                {detailProject.liveUrl && isSafeDisplayUrl(detailProject.liveUrl) && (
                  <a
                    href={detailProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    <span>{copy.liveLink}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {detailProject.repoUrl && isSafeDisplayUrl(detailProject.repoUrl) && (
                  <a
                    href={detailProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>{copy.repoLink}</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => openEdit(detailProject)}
                className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{copy.edit}</span>
              </button>
            </div>
          </div>
        )}
      </PortfolioModal>
    </section>
  );
}
