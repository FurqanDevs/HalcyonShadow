import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CalmBeaconMark } from './CalmBeaconLogo';
import { withBase } from '../utils/paths';
import { STUDIO_META, SHIPPED_WORK, TRADEMARK_NOTICE } from '../data/studioData';

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-[#0B101B] pt-12 lg:pt-16 pb-safe">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-hairline">
          {/* Brand Signature */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <CalmBeaconMark variant="mono-light" decorative className="w-9 h-9 shrink-0" />
              <div>
                <p className="font-display text-[15px] tracking-[0.16em] uppercase leading-none">
                  <span className="font-bold text-[#F8FAFC]">HALCYON</span>
                  <span className="font-normal text-[#94A3B8]"> SHADOW</span>
                </p>
                <p className="text-[13px] text-[#7DD3FC] mt-1">{STUDIO_META.motto}</p>
              </div>
            </div>
            <p className="text-[13px] text-[#94A3B8] max-w-[46ch] leading-relaxed">
              {STUDIO_META.founded} · An active studio where Founder &amp; CEO Furqan practices and
              ships human-guided AI software.
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-6 flex flex-wrap md:justify-end items-start gap-x-6 gap-y-1"
          >
            <a
              href={withBase('')}
              className="min-h-[44px] inline-flex items-center text-[14px] text-[#CBD5E1] hover:text-[#7DD3FC] transition-colors duration-150"
            >
              Studio Overview
            </a>
            <a
              href={withBase('#roster')}
              className="min-h-[44px] inline-flex items-center text-[14px] text-[#CBD5E1] hover:text-[#7DD3FC] transition-colors duration-150"
            >
              Team Roster
            </a>
            <a
              href={withBase('about/')}
              className="min-h-[44px] min-w-[44px] inline-flex items-center text-[14px] text-[#CBD5E1] hover:text-[#7DD3FC] transition-colors duration-150"
            >
              About
            </a>
            <a
              href={SHIPPED_WORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-[14px] text-[#CBD5E1] hover:text-[#7DD3FC] transition-colors duration-150"
            >
              <span>Roam50</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={STUDIO_META.parentSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-[14px] text-[#94A3B8] hover:text-[#7DD3FC] transition-colors duration-150"
            >
              <span>furqan.one</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={STUDIO_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-[14px] text-[#94A3B8] hover:text-[#7DD3FC] transition-colors duration-150"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>

        {/* Legal, IP, Responsible AI & Privacy Colophon (Claire Clause Gate Condition 4) */}
        <div className="pt-8 space-y-2.5 text-[12px] leading-relaxed text-[#94A3B8]">
          <p className="text-[#CBD5E1]">
            © 2026 {STUDIO_META.name} · Founded and operated by Furqan.
          </p>
          <p>{TRADEMARK_NOTICE}</p>
          <p>
            The thirteen named Halcyon Shadow agents are AI software agents, not human employees,
            and do not provide licensed legal, medical, or financial advice.
          </p>
          <p>
            Privacy: This static site uses no cookies, no analytics, and collects no personal data.
            Hosted on GitHub Pages (subject to{' '}
            <a
              href={STUDIO_META.githubPrivacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#CBD5E1] underline decoration-[#3B4D6B] underline-offset-4 hover:text-[#7DD3FC] hover:decoration-[#7DD3FC] transition-colors duration-150"
            >
              GitHub’s Privacy Statement
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            ). Linked products such as Roam50 operate under their own terms and privacy practices.
          </p>
        </div>
      </div>
    </footer>
  );
}
