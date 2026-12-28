import { ArrowDownRight, Languages, Lock, Moon, Plus, ShieldCheck, Sun } from 'lucide-react';
import { PointerEvent as ReactPointerEvent, useState } from 'react';
import { COVER_IMAGES, UI_COPY } from '../data/defaults';
import { Language, ThemeMode } from '../types/portfolio';

interface HeroProps {
  lang: Language;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onQuickAddProject: () => void;
}

export function Hero({
  lang,
  theme,
  onToggleTheme,
  onToggleLang,
  onQuickAddProject,
}: HeroProps) {
  const copy = UI_COPY[lang].hero;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 4.5, ry: x * 5.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="top" className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Clean workspace utility bar directly below Top Bar */}
        <div
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {copy.kicker}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 theme-surface"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
                outlineColor: 'var(--accent-primary)',
              }}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>{copy.toggleLight}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>{copy.toggleDark}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle language between English and Arabic"
              className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 theme-surface"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
                outlineColor: 'var(--accent-primary)',
              }}
            >
              <Languages className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
            </button>
          </div>
        </div>

        {/* Balanced Split-Screen Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1
                className="font-display font-semibold tracking-tight leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.6rem, 5vw, 4.25rem)',
                  color: 'var(--text-primary)',
                }}
              >
                {copy.title}
              </h1>
              <p
                className="mt-3 font-display text-lg font-medium tracking-tight sm:text-xl"
                style={{ color: 'var(--accent-primary)' }}
              >
                {copy.roleLine}
              </p>
              <p
                className="mt-5 max-w-xl text-base leading-[1.72]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-contrast)',
                    outlineColor: 'var(--accent-primary)',
                  }}
                >
                  <span>{copy.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                {/* <button
                  type="button"
                  onClick={onQuickAddProject}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 theme-surface"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                    outlineColor: 'var(--accent-primary)',
                  }}
                >
                  <Plus className="h-4 w-4" />
                  <span>{copy.secondaryCta}</span>
                </button> */}
              </div>
            </div>

            <p
              className="mt-10 border-t pt-5 font-mono-tabular text-xs leading-relaxed"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              {copy.disciplinesLine}
            </p>
          </div>

          {/* Right Column: Cybersecurity Vault & Software Architecture Panel */}
          <div
            className="lg:col-span-6"
            onPointerMove={handleMove}
            onPointerLeave={resetTilt}
            style={{ perspective: '1100px' }}
          >
            <div
              className="relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-2xl border transition-transform duration-200 ease-out"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: '#070d15',
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                boxShadow: 'var(--shadow-elevated)',
              }}
            >
              {!imgFailed ? (
                <img
                  src={COVER_IMAGES.cyber}
                  alt="Architectural cybersecurity vault interior with cool optical glass light beams"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#07101c] via-[#0a192a] to-[#060b12]" />
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050910] via-[#060c15]/65 to-[#060c15]/55" />

              {/* Top quiet security architecture header */}
              <div className="relative z-10 flex items-center justify-between border-b border-slate-200/10 px-6 py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200/90">
                  <ShieldCheck className="h-4 w-4 text-sky-400" />
                  <span>engineer.profile.ts</span>
                </div>
                <Lock className="h-3.5 w-3.5 text-teal-300/80" />
              </div>

              {/* Clean authentic engineering code signature */}
              <div
                dir="ltr"
                className="relative z-10 flex-1 px-6 py-6 sm:px-7 font-mono-tabular text-[12.5px] leading-[1.85] text-slate-200/95 flex flex-col justify-center overflow-x-auto"
              >
                <pre className="m-0 whitespace-pre font-mono-tabular">
                  <code>
                    <span className="text-sky-400">export const</span>{' '}
                    <span className="text-slate-100 font-medium">architect</span>{' '}
                    <span className="text-slate-400">= {'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="text-teal-300">name</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-100">&apos;Abdelwahab Hagag&apos;</span>
                    <span className="text-slate-400">,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-teal-300">focus</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-400">[</span>
                    <span className="text-sky-200">&apos;Cybersecurity&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;AI&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;Full-Stack&apos;</span>
                    <span className="text-slate-400">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-teal-300">stack</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-400">[</span>
                    <span className="text-sky-200">&apos;React&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;Next.js&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;Node.js&apos;</span>
                    <span className="text-slate-400">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-teal-300">backend</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-400">[</span>
                    <span className="text-sky-200">&apos;Flask&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;Laravel&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;SQL&apos;</span>
                    <span className="text-slate-400">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-teal-300">mobile</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-100">&apos;Flutter&apos;</span>
                    <span className="text-slate-400">,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-teal-300">roles</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-400">[</span>
                    <span className="text-sky-200">&apos;CS Lecturer&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;Hardware&apos;</span>
                    <span className="text-slate-400">,</span>{' '}
                    <span className="text-sky-200">&apos;Writer&apos;</span>
                    <span className="text-slate-400">]</span>
                    {'\n'}
                    <span className="text-slate-400">{'}'};</span>
                  </code>
                </pre>
              </div>

              {/* Bottom caption line */}
              <div className="relative z-10 flex items-center justify-between border-t border-slate-200/10 px-6 py-3.5 text-xs text-slate-300/80">
                <span>
                  {lang === 'en'
                    ? 'Security by design · Clean front-to-back architecture'
                    : 'أمان منذ التصميم · هندسة برمجية نظيفة ومتكاملة'}
                </span>
                <span className="font-mono-tabular text-sky-300/85">2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below the hero split */}
        <div
          className="mt-12 grid grid-cols-2 gap-6 border-t pt-8 sm:mt-14 lg:grid-cols-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {copy.stats.map((item) => (
            <div key={item.label} className="min-w-0">
              <div
                className="font-display font-mono-tabular text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.value}
              </div>
              <div
                className="mt-1 text-xs sm:text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
