import { useState } from 'react';
import { SKILL_GROUPS, UI_COPY } from '../data/defaults';
import { Language } from '../types/portfolio';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  lang: Language;
}

type SkillFilter = 'all' | 'engineering' | 'security_ai' | 'leadership';

export function SkillsSection({ lang }: SkillsSectionProps) {
  const copy = UI_COPY[lang].skills;
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleGroups =
    filter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.filterGroup === filter);

  const tabs: { id: SkillFilter; label: string }[] = [
    { id: 'all', label: copy.tabs.all },
    { id: 'engineering', label: copy.tabs.engineering },
    { id: 'security_ai', label: copy.tabs.security_ai },
    { id: 'leadership', label: copy.tabs.leadership },
  ];

  return (
    <section id="skills" className="py-20 sm:py-24">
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

            {/* Interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Filter skill areas"
              className="flex flex-wrap items-center gap-1 rounded-xl border p-1 self-start lg:self-auto"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {tabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className="rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                      color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                      outlineColor: 'var(--accent-primary)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleGroups.map((group, idx) => (
            <Reveal key={group.id} delayMs={Math.min(idx * 50, 220)}>
              <article
                className="group flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 theme-surface hover:-translate-y-0.5"
                style={{
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className="font-display text-xl font-semibold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {lang === 'ar' ? group.titleAr : group.titleEn}
                    </h3>
                    <span
                      className="font-mono-tabular text-xs font-medium shrink-0"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {group.index}
                    </span>
                  </div>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {lang === 'ar' ? group.summaryAr : group.summaryEn}
                  </p>
                </div>

                {/* Unboxed metadata stack with typographic separators */}
                <p
                  className="mt-6 border-t pt-4 text-xs font-medium leading-6"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {group.items.map((item, i) => (
                    <span key={item}>
                      <span>{item}</span>
                      {i < group.items.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-2"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
