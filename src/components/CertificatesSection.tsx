import {
  ArrowUpRight,
  Award,
  // Pencil,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { UI_COPY } from '../data/defaults';
import { CertificateDomain, CertificateItem, Language } from '../types/portfolio';
import {
  compressImageFile,
  isSafeDisplayUrl,
  sanitizeExternalUrl,
} from '../utils/storage';
import { PortfolioModal } from './PortfolioModal';
import { Reveal } from './Reveal';

interface CertificatesSectionProps {
  lang: Language;
  certificates: CertificateItem[];
  onSaveCertificate: (cert: CertificateItem) => void;
  onDeleteCertificate: (id: string) => void;
}

const DOMAIN_LABELS: Record<CertificateDomain, { en: string; ar: string }> = {
  security: { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
  ai: { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي' },
  web: { en: 'Web Development', ar: 'تطوير الويب' },
  mobile: { en: 'Mobile / Flutter', ar: 'موبايل / Flutter' },
  hardware: { en: 'Hardware Maintenance', ar: 'صيانة الحواسيب' },
  academic: { en: 'CS & Teaching', ar: 'علوم الحاسب والتدريس' },
};

const EMPTY_CERT: Omit<CertificateItem, 'id'> = {
  title: '',
  issuer: '',
  date: '',
  credentialId: '',
  verifyUrl: '',
  imageData: '',
  domain: 'security',
  notes: '',
};

export function CertificatesSection({
  lang,
  certificates,
  onSaveCertificate,
  onDeleteCertificate,
}: CertificatesSectionProps) {
  const copy = UI_COPY[lang].certs;
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<CertificateItem, 'id'>>(EMPTY_CERT);
  const [formError, setFormError] = useState('');
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const openAdd = (domain: CertificateDomain = 'security') => {
    setEditingId(null);
    setForm({ ...EMPTY_CERT, domain });
    setFormError('');
    setEditorOpen(true);
  };

  const openEdit = (cert: CertificateItem) => {
    setEditingId(cert.id);
    setForm({
      title: cert.title,
      issuer: cert.issuer,
      date: cert.date,
      credentialId: cert.credentialId ?? '',
      verifyUrl: cert.verifyUrl ?? '',
      imageData: cert.imageData ?? '',
      domain: cert.domain,
      notes: cert.notes ?? '',
    });
    setFormError('');
    setLightboxCert(null);
    setEditorOpen(true);
  };

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1400, 0.82);
      setForm((prev) => ({ ...prev, imageData: dataUrl }));
      setFormError('');
    } catch {
      setFormError(
        lang === 'ar'
          ? 'تعذر قراءة الصورة. استخدم صيغة PNG أو JPG أو WebP.'
          : 'Unable to process image. Please use PNG, JPG, or WebP.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.issuer.trim()) {
      setFormError(
        lang === 'ar'
          ? 'يرجى إدخال عنوان الشهادة والجهة المانحة.'
          : 'Please enter both the certificate title and issuing organization.'
      );
      return;
    }

    onSaveCertificate({
      id: editingId ?? `cert-${Date.now()}`,
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      date: form.date.trim() || String(new Date().getFullYear()),
      credentialId: form.credentialId?.trim() || undefined,
      verifyUrl: form.verifyUrl ? sanitizeExternalUrl(form.verifyUrl) : undefined,
      imageData: form.imageData?.trim() || undefined,
      domain: form.domain,
      notes: form.notes?.trim() || undefined,
    });
    setEditorOpen(false);
  };

  return (
    <section
      id="credentials"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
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
            {/* اضافة شهادة */}
            {/* <button
              type="button"
              onClick={() => openAdd('security')}
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 sm:self-auto"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Plus className="h-4 w-4" />
              <span>{copy.addBtn}</span>
            </button> */}
          </div>
        </Reveal>

        {certificates.length === 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {copy.emptySlots.map((slot, idx) => (
              <Reveal key={slot.domain} delayMs={idx * 65}>
                {/* <button
                  type="button"
                  onClick={() => openAdd(slot.domain)}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-dashed p-7 text-start transition-colors hover:border-[var(--accent-primary)] theme-surface"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div>
                    <Award
                      className="h-5 w-5 transition-colors group-hover:text-[var(--accent-primary)]"
                      style={{ color: 'var(--text-muted)' }}
                    />
                    <h3
                      className="mt-5 font-display text-lg font-semibold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {slot.label}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {slot.hint}
                    </p>
                  </div>
                  <span
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{copy.addBtn}</span>
                  </span>
                </button> */}
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => {
              const hasImage = Boolean(cert.imageData && isSafeDisplayUrl(cert.imageData));
              const hasVerify = Boolean(cert.verifyUrl && isSafeDisplayUrl(cert.verifyUrl));
              return (
                <Reveal key={cert.id} delayMs={Math.min(idx * 55, 220)}>
                  <article
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border theme-surface"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxCert(cert)}
                      className="relative block aspect-[4/3] w-full overflow-hidden border-b bg-[#0b0d14] text-start"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      {hasImage ? (
                        <img
                          src={cert.imageData}
                          alt={cert.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0e121b] via-[#131926] to-[#0b1f33] p-6">
                          <span className="font-mono-tabular text-xs text-sky-300/80">
                            {DOMAIN_LABELS[cert.domain][lang]}
                          </span>
                          <div>
                            <p className="font-display text-lg font-semibold text-white">
                              {cert.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-300">{cert.issuer}</p>
                          </div>
                        </div>
                      )}
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                          {DOMAIN_LABELS[cert.domain][lang]} · {cert.date}
                        </p>
                        <h3
                          className="mt-2 font-display text-lg font-semibold leading-snug"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {cert.issuer}
                        </p>
                        {cert.credentialId && (
                          <p
                            className="font-mono-tabular mt-2 text-xs"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {copy.credentialId}: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      <div
                        className="mt-5 flex items-center justify-between gap-2 border-t pt-3.5"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {hasVerify ? (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold hover:opacity-80"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            <span>{copy.verifyLink}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setLightboxCert(cert)}
                            className="text-xs font-semibold hover:opacity-80"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {lang === 'ar' ? 'عرض الشهادة' : 'View'}
                          </button>
                        )}
                        {/* تعديل او حذف */}
                        {/* <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(cert)}
                            aria-label={`Edit ${cert.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {confirmDeleteId === cert.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteCertificate(cert.id);
                                setConfirmDeleteId(null);
                              }}
                              className="inline-flex h-8 items-center rounded-lg bg-rose-600 px-2 text-xs font-semibold text-white"
                            >
                              {lang === 'ar' ? 'تأكيد' : 'Confirm'}
                            </button>
                          ) : (
                            <button
                              type="button"
                               onClick={() => setConfirmDeleteId(cert.id)}
                              aria-label={`Delete ${cert.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border hover:text-rose-500"
                              style={{
                                borderColor: 'var(--border-hairline)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              { <Trash2 className="h-3.5 w-3.5" /> }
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

      {/* Add / Edit Certificate Modal */}
      <PortfolioModal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={
          editingId
            ? lang === 'ar'
              ? 'تعديل الشهادة'
              : 'Edit Certificate'
            : lang === 'ar'
            ? 'إضافة شهادة جديدة'
            : 'Add Certificate'
        }
        subtitle={
          lang === 'ar'
            ? 'ارفع صورة الشهادة أو أضف رابط التحقق الرسمي.'
            : 'Upload a certificate image or attach an official verification URL.'
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-500">
              {formError}
            </p>
          )}

          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'ar' ? 'عنوان الشهادة *' : 'Certificate Title *'}
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Certified Ethical Hacker"
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'الجهة المانحة *' : 'Issuing Organization *'}
              <input
                type="text"
                required
                value={form.issuer}
                onChange={(e) => setForm((p) => ({ ...p, issuer: e.target.value }))}
                placeholder="e.g. Coursera, Cisco, University"
                className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'التخصص' : 'Domain'}
              <select
                value={form.domain}
                onChange={(e) =>
                  setForm((p) => ({ ...p, domain: e.target.value as CertificateDomain }))
                }
                className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                {(Object.keys(DOMAIN_LABELS) as CertificateDomain[]).map((key) => (
                  <option key={key} value={key}>
                    {DOMAIN_LABELS[key][lang]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'تاريخ الإصدار' : 'Issue Date'}
              <input
                type="text"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                placeholder="e.g. May 2026"
                className="font-mono-tabular mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {copy.credentialId}
              <input
                type="text"
                value={form.credentialId}
                onChange={(e) => setForm((p) => ({ ...p, credentialId: e.target.value }))}
                placeholder="Optional ID"
                className="font-mono-tabular mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          </div>

          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'ar' ? 'رابط التحقق من الشهادة (اختياري)' : 'Verification URL (Optional)'}
            <input
              type="text"
              value={form.verifyUrl}
              onChange={(e) => setForm((p) => ({ ...p, verifyUrl: e.target.value }))}
              placeholder="https://verify.example.com/..."
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          <div>
            <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar' ? 'صورة الشهادة' : 'Certificate Image'}
            </p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="mt-1.5 flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-5 text-center transition-colors hover:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              {form.imageData && isSafeDisplayUrl(form.imageData) ? (
                <img
                  src={form.imageData}
                  alt="Preview"
                  className="max-h-40 rounded-lg object-contain"
                />
              ) : (
                <>
                  <Upload className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} />
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {copy.uploadHint}
                  </span>
                </>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleUpload}
            />
            {form.imageData && (
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, imageData: '' }))}
                className="mt-2 text-xs text-rose-500 hover:underline"
              >
                {lang === 'ar' ? 'إزالة الصورة' : 'Remove image'}
              </button>
            )}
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
              {lang === 'ar' ? 'حفظ الشهادة' : 'Save Certificate'}
            </button>
          </div>
        </form>
      </PortfolioModal>

      {/* Lightbox Viewer */}
      <PortfolioModal
        open={Boolean(lightboxCert)}
        onClose={() => setLightboxCert(null)}
        title={lightboxCert?.title ?? ''}
        subtitle={
          lightboxCert
            ? `${lightboxCert.issuer} · ${lightboxCert.date}`
            : undefined
        }
        size="xl"
      >
        {lightboxCert && (
          <div className="space-y-4">
            {lightboxCert.imageData && isSafeDisplayUrl(lightboxCert.imageData) && (
              <div
                className="overflow-hidden rounded-xl border bg-black/40 p-2"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <img
                  src={lightboxCert.imageData}
                  alt={lightboxCert.title}
                  className="mx-auto max-h-[60vh] w-auto rounded-lg object-contain"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {DOMAIN_LABELS[lightboxCert.domain][lang]}
                {lightboxCert.credentialId && ` · ${copy.credentialId}: ${lightboxCert.credentialId}`}
              </div>
              <div className="flex items-center gap-2">
                {lightboxCert.verifyUrl && isSafeDisplayUrl(lightboxCert.verifyUrl) && (
                  <a
                    href={lightboxCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    <span>{copy.verifyLink}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {/* <button
                  type="button"
                  onClick={() => openEdit(lightboxCert)}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>{lang === 'ar' ? 'تعديل' : 'Edit'}</span>
                </button> */}
              </div>
            </div>
          </div>
        )}
      </PortfolioModal>
    </section>
  );
}
