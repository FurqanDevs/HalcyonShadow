import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CalmBeaconLockup } from './CalmBeaconLogo';
import { withBase } from '../utils/paths';
import { SHIPPED_WORK } from '../data/studioData';

export default function Header({ activePage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { id: 'home', label: 'Studio', href: withBase('') },
    { id: 'roster', label: 'Team', href: withBase('#roster') },
    { id: 'about', label: 'About', href: withBase('about/') },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B101B]/95 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        <a
          href={withBase('')}
          aria-label="Halcyon Shadow — Studio Overview"
          className="inline-flex items-center min-h-[44px] py-1 shrink-0"
        >
          <CalmBeaconLockup />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center h-full gap-1">
          {navItems.map((item) => {
            const isCurrent =
              (activePage === 'home' && item.id === 'home') ||
              (activePage === 'about' && item.id === 'about');
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative h-full min-h-[44px] px-3.5 inline-flex items-center text-[14px] font-medium transition-colors duration-150 ${
                  isCurrent
                    ? 'text-[#7DD3FC]'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-0 h-[2px] bg-[#7DD3FC]"
                  />
                )}
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-2 h-4 w-px bg-[#3B4D6B]/60"
          />

          <a
            href={SHIPPED_WORK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#F8FAFC] border border-[#3B4D6B]/70 hover:border-[#7DD3FC]/70 rounded-sm bg-[#141B26] hover:bg-[#1A2332] transition-colors duration-150"
          >
            <span>Roam50</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[#3B4D6B]/60 bg-[#141B26] text-[#F8FAFC] hover:border-[#7DD3FC]/70 transition-colors duration-150"
        >
          {menuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#141B26] border-b border-[#3B4D6B]/60 px-5 py-3"
        >
          <ul className="divide-y divide-[#3B4D6B]/30">
            {navItems.map((item) => {
              const isCurrent =
                (activePage === 'home' && item.id === 'home') ||
                (activePage === 'about' && item.id === 'about');
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`min-h-[48px] w-full flex items-center justify-between text-[15px] font-medium ${
                      isCurrent ? 'text-[#7DD3FC]' : 'text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="text-[11px] uppercase tracking-[0.12em] text-[#7DD3FC]"
                      >
                        Current
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={SHIPPED_WORK.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="min-h-[48px] w-full flex items-center justify-between text-[15px] font-medium text-[#F8FAFC]"
              >
                <span>
                  Explore Roam50
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
