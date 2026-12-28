import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_COPY } from '../data/defaults';
import { Language } from '../types/portfolio';

interface HeaderProps {
  lang: Language;
}

export function Header({ lang }: HeaderProps) {
  const copy = UI_COPY[lang];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#skills', label: copy.nav.skills },
    { href: '#projects', label: copy.nav.projects },
    { href: '#credentials', label: copy.nav.credentials },
    { href: '#disciplines', label: copy.nav.about },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'theme-surface-glass' : 'border-transparent bg-transparent'
      }`}
      style={{
        borderColor: scrolled ? 'var(--border-hairline)' : 'transparent',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{
            color: 'var(--text-primary)',
            outlineColor: 'var(--accent-primary)',
          }}
        >
          <img
            src={copy.brand}
            alt="Abdelwahab Hagag"
            className="h-20 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:opacity-100"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span className="transition-colors group-hover:text-[var(--text-primary)]">
                {item.label}
              </span>
              <span
                className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-contrast)',
              outlineColor: 'var(--accent-primary)',
            }}
          >
            {copy.ctaHeader}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border md:hidden"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile drawer */}
      {menuOpen && (
        <div
          className="border-b px-6 py-4 md:hidden theme-surface-glass"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-contrast)',
              }}
            >
              {copy.ctaHeader}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
