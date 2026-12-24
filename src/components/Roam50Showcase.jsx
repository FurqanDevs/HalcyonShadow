import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SHIPPED_WORK } from '../data/studioData';

export default function Roam50Showcase() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-hairline scroll-mt-16 lg:scroll-mt-[72px]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-10">
          <div className="lg:col-span-3">
            <p className="tnum text-[12px] font-medium uppercase tracking-[0.12em] text-[#94A3B8]">
              04 <span aria-hidden="true" className="text-[#475569] mx-1">/</span> Shipped Work
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="work-heading"
              className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.18] tracking-[-0.022em] text-white"
            >
              Proof in production, not pitch decks.
            </h2>
          </div>
        </div>

        <article className="bg-[#141B26] border border-hairline grid grid-cols-1 lg:grid-cols-12">
          {/* Narrative & Specs */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                  {SHIPPED_WORK.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-[11px] font-semibold uppercase tracking-[0.08em] bg-[#7DD3FC]/10 text-[#7DD3FC] border border-[#7DD3FC]/30">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC]" />
                  Live
                </span>
              </div>

              <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-white">
                {SHIPPED_WORK.name}
              </h3>

              <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.68] text-[#CBD5E1] max-w-[52ch]">
                {SHIPPED_WORK.summary}
              </p>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-hairline">
                {SHIPPED_WORK.pillars.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
                      {item.label}
                    </dt>
                    <dd className="text-[13px] font-medium text-[#F8FAFC] mt-1">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7">
              <a
                href={SHIPPED_WORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 rounded-sm bg-[#7DD3FC] hover:bg-[#BAE6FD] text-[#0B101B] font-semibold text-[15px] inline-flex items-center justify-center gap-2 w-full sm:w-auto transition-colors duration-150"
              >
                <span>{SHIPPED_WORK.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          {/* Minimal Architectural Preview Frame (Zero external images, zero bloat) */}
          <div className="lg:col-span-5 bg-[#0B101B] border-t lg:border-t-0 lg:border-l border-hairline p-6 sm:p-8 flex items-center justify-center">
            <div className="w-full max-w-[380px] border border-hairline bg-[#141B26]">
              {/* Browser Chrome Strip */}
              <div className="h-9 px-3.5 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#3B4D6B]" />
                  <span className="w-2 h-2 rounded-full bg-[#3B4D6B]" />
                  <span className="w-2 h-2 rounded-full bg-[#3B4D6B]" />
                </div>
                <span className="text-[11px] font-mono text-[#94A3B8]">
                  {SHIPPED_WORK.displayDomain}
                </span>
                <span aria-hidden="true" className="w-8" />
              </div>

              {/* Clean Architectural Passport Specimen */}
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
                      U.S. Travel Passport
                    </p>
                    <p className="font-display text-[20px] font-bold text-white mt-0.5">Roam50</p>
                  </div>
                  <span className="tnum text-[11px] font-semibold text-[#CBD5E1] px-2.5 py-1 border border-hairline bg-[#0B101B]">
                    PWA
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-px bg-hairline border border-hairline">
                  <div className="bg-[#0B101B] p-3 text-center">
                    <p className="tnum font-display text-[20px] font-bold text-white">50</p>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">States</p>
                  </div>
                  <div className="bg-[#0B101B] p-3 text-center">
                    <p className="tnum font-display text-[20px] font-bold text-[#7DD3FC]">63</p>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">Parks</p>
                  </div>
                  <div className="bg-[#0B101B] p-3 text-center">
                    <p className="tnum font-display text-[20px] font-bold text-white">50</p>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">Cities</p>
                  </div>
                </div>

                <div className="space-y-2 text-[12px] text-[#CBD5E1]">
                  <div className="flex items-center justify-between gap-3 py-1.5 border-b border-hairline">
                    <span>Cloud Sync</span>
                    <span className="text-[#7DD3FC] shrink-0">Explorers Board</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-1.5">
                    <span>Architecture</span>
                    <span className="text-[#94A3B8] shrink-0">Offline-Ready PWA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
