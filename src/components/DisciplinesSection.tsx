import { UI_COPY } from '../data/defaults';
import { Language } from '../types/portfolio';
import { Reveal } from './Reveal';

interface DisciplinesSectionProps {
  lang: Language;
}

export function DisciplinesSection({ lang }: DisciplinesSectionProps) {
  const copy = UI_COPY[lang].disciplines;

  return (
    <section
      id="disciplines"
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

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {copy.cards.map((card, idx) => (
            <Reveal key={card.num} delayMs={idx * 70}>
              <div
                className="flex h-full flex-col border-t pt-6"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span className="font-mono-tabular">{card.num}</span>
                  <span>{card.meta}</span>
                </div>
                <h3
                  className="mt-4 font-display text-2xl font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {card.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {card.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
