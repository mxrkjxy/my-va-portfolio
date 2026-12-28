import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react';
import { HEADER_CONTENT, NAV_ITEMS, type NavSectionKey } from '../data/portfolioData';
import type { ThemeMode, ThemeToggleOrigin } from '../hooks/useTheme';
import { AnimatedLogo } from './AnimatedLogo';

interface HeaderProps {
  activeNav: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
  theme: ThemeMode;
  onToggleTheme: (origin?: ThemeToggleOrigin) => void;
  braces: { open: string; close: string; opacity: number };
}

function ThemeSwitch({
  id,
  isDark,
  label,
  onToggle,
  className = '',
}: {
  id: string;
  isDark: boolean;
  label: string;
  onToggle: (origin?: ThemeToggleOrigin) => void;
  className?: string;
}) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const rect = e.currentTarget.parentElement?.getBoundingClientRect();
    if (rect) {
      // Match .mjc-theme-slider::before center (1.1em thumb at 0.45em left, +1.5em in dark mode)
      const thumbCenterRatio = (isDark ? 2.5 : 1) / 3.5;
      onToggle({
        x: rect.left + rect.width * thumbCenterRatio,
        y: rect.top + rect.height / 2,
      });
    } else {
      onToggle();
    }
  };

  return (
    <label className={`mjc-theme-switch ${className}`} title={label}>
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={isDark}
        aria-checked={isDark}
        aria-label={label}
        onChange={handleChange}
        className="mjc-theme-switch-input"
      />
      <span className="mjc-theme-slider" aria-hidden="true" />
    </label>
  );
}

export function Header({ activeNav, onNavClick, theme, onToggleTheme, braces }: HeaderProps) {
  const [squeezingNav, setSqueezingNav] = useState<NavSectionKey | null>(null);
  const [navFade, setNavFade] = useState({ left: false, right: false });
  const squeezeTimerRef = useRef<number | null>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const mobileLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const isDark = theme === 'dark';
  const themeLabel = isDark ? HEADER_CONTENT.switchToLightLabel : HEADER_CONTENT.switchToDarkLabel;

  const updateNavFade = useCallback(() => {
    const container = mobileNavRef.current;
    if (!container) return;
    const left = container.scrollLeft > 2;
    const right = container.scrollLeft + container.clientWidth < container.scrollWidth - 2;
    setNavFade((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  }, []);

  useEffect(() => {
    return () => {
      if (squeezeTimerRef.current !== null) {
        window.clearTimeout(squeezeTimerRef.current);
      }
    };
  }, []);

  // Track horizontal overflow on the mobile nav bar so edge fades appear only when needed
  useEffect(() => {
    const container = mobileNavRef.current;
    if (!container) return;

    updateNavFade();
    container.addEventListener('scroll', updateNavFade, { passive: true });
    window.addEventListener('resize', updateNavFade);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateNavFade);
      resizeObserver.observe(container);
    }

    return () => {
      container.removeEventListener('scroll', updateNavFade);
      window.removeEventListener('resize', updateNavFade);
      resizeObserver?.disconnect();
    };
  }, [updateNavFade]);

  // Keep the active link horizontally centered/visible in the mobile scroll rail
  useEffect(() => {
    const container = mobileNavRef.current;
    const activeEl = mobileLinkRefs.current[activeNav];
    if (!container || !activeEl) return;

    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.offsetWidth / 2;
    const reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [activeNav]);

  const handleNavClick = (section: NavSectionKey) => {
    onNavClick(section);
    setSqueezingNav(null);
    if (squeezeTimerRef.current !== null) {
      window.clearTimeout(squeezeTimerRef.current);
    }
    requestAnimationFrame(() => {
      setSqueezingNav(section);
      squeezeTimerRef.current = window.setTimeout(() => {
        setSqueezingNav(null);
      }, 300);
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      {/* Top Row: Logo + Desktop Nav / Mobile Theme Toggle */}
      <div className="max-w-6xl mx-auto px-page-margin h-16 md:h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
        <AnimatedLogo braces={braces} onClick={() => onNavClick('home')} />

        {/* Desktop Navigation */}
        <nav
          aria-label={HEADER_CONTENT.primaryNavAriaLabel}
          className="hidden md:flex items-center md:gap-1.5 lg:gap-gutter-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            const isSqueezing = squeezingNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`nav-link whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 md:px-0.5 lg:px-1 hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                  isActive ? 'text-primary' : 'text-on-surface-muted'
                } ${isSqueezing ? 'is-squeezing' : ''}`}
              >
                <span
                  className={`nav-brace font-mono text-[#9a6300] dark:text-accent transition-opacity duration-state-change ease-state-change ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                >
                  {'{'}
                </span>
                <span className="nav-link-label">{item.label}</span>
                <span
                  className={`nav-brace font-mono text-[#9a6300] dark:text-accent transition-opacity duration-state-change ease-state-change ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                >
                  {'}'}
                </span>
              </a>
            );
          })}

          <ThemeSwitch
            id="theme-toggle"
            isDark={isDark}
            label={themeLabel}
            onToggle={onToggleTheme}
            className="md:ml-1.5 lg:ml-0"
          />

          <a
            href={HEADER_CONTENT.ctaHref}
            onClick={() => onNavClick('contact')}
            className="md:ml-2 lg:ml-0 whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-[#d99b26] active:bg-[#d99b26] dark:hover:bg-[#f8ca6b] dark:active:bg-[#f8ca6b] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span>{HEADER_CONTENT.ctaLabel}</span>
          </a>
        </nav>

        {/* Mobile CTA */}
        <a
          href={HEADER_CONTENT.ctaHref}
          onClick={() => onNavClick('contact')}
          className="md:hidden whitespace-nowrap shrink-0 inline-flex items-center justify-center h-10 px-3.5 rounded bg-accent text-on-accent font-body text-label-lg [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-[#d99b26] active:bg-[#d99b26] dark:hover:bg-[#f8ca6b] dark:active:bg-[#f8ca6b] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <span>{HEADER_CONTENT.ctaLabel}</span>
        </a>
      </div>

      {/* Mobile Scrollable Navbar Row with Pinned Theme Switch */}
      <div className="md:hidden flex items-center border-t border-outline-variant">
        <div className="relative flex-1 min-w-0">
          <nav
            ref={mobileNavRef}
            aria-label={HEADER_CONTENT.mobileNavAriaLabel}
            className="flex items-center gap-1 h-11 pl-page-margin pr-3 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              const isSqueezing = squeezingNav === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    mobileLinkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-link whitespace-nowrap shrink-0 inline-flex items-center gap-0.5 font-body text-label-lg min-h-[44px] px-1.5 hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                    isActive ? 'text-primary' : 'text-on-surface-muted'
                  } ${isSqueezing ? 'is-squeezing' : ''}`}
                >
                  <span
                    className={`nav-brace font-mono text-[#9a6300] dark:text-accent transition-opacity duration-state-change ease-state-change ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    {'{'}
                  </span>
                  <span className="nav-link-label">{item.label}</span>
                  <span
                    className={`nav-brace font-mono text-[#9a6300] dark:text-accent transition-opacity duration-state-change ease-state-change ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    {'}'}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Left-edge fade when beginning links are scrolled out of view */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 inset-y-0 w-10 bg-gradient-to-r from-surface via-surface/85 to-transparent transition-opacity duration-200 motion-reduce:transition-none ${
              navFade.left ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Right-edge fade when additional links extend past the right edge */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 inset-y-0 w-10 bg-gradient-to-l from-surface via-surface/85 to-transparent transition-opacity duration-200 motion-reduce:transition-none ${
              navFade.right ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        <div className="shrink-0 flex items-center h-11 pl-3 pr-page-margin bg-surface">
          <ThemeSwitch
            id="theme-toggle-mobile"
            isDark={isDark}
            label={themeLabel}
            onToggle={onToggleTheme}
          />
        </div>
      </div>
    </header>
  );
}
