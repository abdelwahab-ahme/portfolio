import { UI_COPY } from '../data/defaults';
import { Language } from '../types/portfolio';

interface MarqueeRibbonProps {
  lang: Language;
}

export function MarqueeRibbon({ lang }: MarqueeRibbonProps) {
  const text = UI_COPY[lang].marquee;
  const items = [0, 1, 2, 3];

  return (
    <div
      aria-hidden="true"
      className="marquee-container overflow-hidden border-y py-4"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-surface-glass)',
      }}
    >
      <div className="marquee-track">
        {items.map((idx) => (
          <span
            key={idx}
            className="mx-6 whitespace-nowrap text-xs font-medium tracking-[0.08em] sm:text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {text}
            <span className="mx-6 opacity-40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
