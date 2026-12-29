
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/defaults';
import { CertificateDomain, CertificateItem, Language } from '../types/portfolio';
import { isSafeDisplayUrl } from '../utils/storage';
import { PortfolioModal } from './PortfolioModal';
import { Reveal } from './Reveal';

interface CertificatesSectionProps {
  lang: Language;
  certificates: CertificateItem[];
}

const DOMAIN_LABELS: Record<CertificateDomain, { en: string; ar: string }> = {
  security: { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
  ai: { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي' },
  web: { en: 'Web Development', ar: 'تطوير الويب' },
  mobile: { en: 'Mobile / Flutter', ar: 'موبايل / Flutter' },
  hardware: { en: 'Hardware Maintenance', ar: 'صيانة الحواسيب' },
  academic: { en: 'CS & Teaching', ar: 'علوم الحاسب والتدريس' },
};

export function CertificatesSection({ lang, certificates }: CertificatesSectionProps) {
  const copy = UI_COPY[lang].certs;
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="credentials"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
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
        </Reveal>

        {certificates.length === 0 ? (
          <div className="mt-12 rounded-2xl border p-12 text-center theme-surface"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {lang === 'ar' ? 'لا توجد شهادات لعرضها حالياً.' : 'No certificates to display yet.'}
            </p>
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
                          <p className="font-mono-tabular mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                            {copy.credentialId}: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      <div
                        className="mt-5 flex items-center gap-2 border-t pt-3.5"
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
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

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
            </div>
          </div>
        )}
      </PortfolioModal>
    </section>
  );
}
