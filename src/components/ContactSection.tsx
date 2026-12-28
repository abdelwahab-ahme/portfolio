import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Pencil,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { UI_COPY } from '../data/defaults';
import { ContactProfile, Language } from '../types/portfolio';
import { isSafeDisplayUrl, sanitizeExternalUrl } from '../utils/storage';
import { PortfolioModal } from './PortfolioModal';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  lang: Language;
  contact: ContactProfile;
  onSaveContact: (next: ContactProfile) => void;
}

export function ContactSection({
  lang,
  contact,
  onSaveContact,
}: ContactSectionProps) {
  const copy = UI_COPY[lang].contact;
  const [copied, setCopied] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState<ContactProfile>(contact);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleOpenEdit = () => {
    setDraft(contact);
    setEditOpen(true);
  };

  const handleSaveDraft = (e: FormEvent) => {
    e.preventDefault();
    onSaveContact({
      ...draft,
      email: draft.email.trim() || contact.email,
      phone: draft.phone.trim(),
      githubUrl: sanitizeExternalUrl(draft.githubUrl),
      linkedinUrl: sanitizeExternalUrl(draft.linkedinUrl),
      xUrl: sanitizeExternalUrl(draft.xUrl),
      websiteUrl: sanitizeExternalUrl(draft.websiteUrl),
    });
    setEditOpen(false);
  };

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n—\n${senderName.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`
    );
    const anchor = document.createElement('a');
    anchor.href = `mailto:${encodeURIComponent(contact.email)}?subject=${mailSubject}&body=${mailBody}`;
    anchor.click();
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  const socialChannels = [
    // { label: 'GitHub', url: contact.githubUrl },
    { label: 'LinkedIn', url: contact.linkedinUrl },
    { label: 'X / Twitter', url: contact.xUrl },
    { label: 'Facebook', url: contact.websiteUrl },
  ];

  return (
    <section
      id="contact"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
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

            <div
              className="mt-8 space-y-5 border-t pt-6"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    {copy.directLabel}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 flex items-center gap-2 text-sm font-semibold break-all hover:opacity-80"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                    <span>{contact.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copy.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              {contact.phone && (
                <p className="font-mono-tabular text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {contact.phone}
                </p>
              )}

              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {lang === 'ar' ? contact.locationAr : contact.locationEn}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {socialChannels.map((ch) =>
                  ch.url && isSafeDisplayUrl(ch.url) ? (
                    <a
                      key={ch.label}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)] theme-surface"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span>{ch.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={handleOpenEdit}
                      className="flex items-center justify-between rounded-lg border border-dashed px-3.5 py-2.5 text-xs font-medium transition-colors hover:border-[var(--accent-primary)]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>{ch.label}</span>
                      <Pencil className="h-3 w-3 opacity-70" />
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-80"
                style={{ color: 'var(--accent-primary)' }}
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{copy.editLinks}</span>
              </button>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <form
              onSubmit={handleCompose}
              className="rounded-2xl border p-6 sm:p-8 theme-surface"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {copy.formName}
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </label>
                <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {copy.formEmail}
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </label>
              </div>

              <label className="mt-4 block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {copy.formSubject}
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
              </label>

              <label className="mt-4 block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {copy.formMessage}
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
              </label>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Send className="h-4 w-4" />
                  <span>{copy.sendBtn}</span>
                </button>
                {sentNotice && (
                  <p className="text-xs font-medium" style={{ color: 'var(--accent-primary)' }}>
                    {copy.sentNote}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      {/* Edit Contact Links Modal */}
      <PortfolioModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title={copy.editLinks}
        size="md"
      >
        <form onSubmit={handleSaveDraft} className="space-y-4">
          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            Email
            <input
              type="email"
              required
              value={draft.email}
              onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </label>
          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            Phone / WhatsApp
            <input
              type="text"
              value={draft.phone}
              onChange={(e) => setDraft((p) => ({ ...p, phone: e.target.value }))}
              placeholder="+20 ..."
              className="font-mono-tabular mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </label>
          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            GitHub URL
            <input
              type="text"
              value={draft.githubUrl}
              onChange={(e) => setDraft((p) => ({ ...p, githubUrl: e.target.value }))}
              placeholder="https://github.com/..."
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </label>
          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            LinkedIn URL
            <input
              type="text"
              value={draft.linkedinUrl}
              onChange={(e) => setDraft((p) => ({ ...p, linkedinUrl: e.target.value }))}
              placeholder="https://linkedin.com/in/..."
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </label>
          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            X / Twitter URL
            <input
              type="text"
              value={draft.xUrl}
              onChange={(e) => setDraft((p) => ({ ...p, xUrl: e.target.value }))}
              placeholder="https://x.com/..."
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </label>
          <label className="block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            Personal Website
            <input
              type="text"
              value={draft.websiteUrl}
              onChange={(e) => setDraft((p) => ({ ...p, websiteUrl: e.target.value }))}
              placeholder="https://..."
              className="mt-1.5 w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="rounded-lg border px-4 py-2 text-xs font-semibold"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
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
              {lang === 'ar' ? 'حفظ' : 'Save'}
            </button>
          </div>
        </form> 
      </PortfolioModal>
    </section>
  );
}
