import React from 'react';
import { OPERATING_MODES } from '../data/studioData';

export default function OperatingModelSection() {
  return (
    <section
      id="operating-model"
      aria-labelledby="operating-model-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-hairline scroll-mt-16 lg:scroll-mt-[72px]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
          <div className="lg:col-span-3">
            <p className="tnum text-[12px] font-medium uppercase tracking-[0.12em] text-[#94A3B8]">
              02 <span aria-hidden="true" className="text-[#475569] mx-1">/</span> Operating Model
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="operating-model-heading"
              className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.18] tracking-[-0.022em] text-white"
            >
              Two speeds, matched to blast radius.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#CBD5E1] max-w-[58ch]">
              Not every personal tool needs an enterprise committee, and no public launch should
              skip security, privacy, or QA. Nora Northstar chooses the speed up front so rigor
              matches the stakes.
            </p>
          </div>
        </div>

        {/* Hairline-Divided Diptych */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline border border-hairline">
          {OPERATING_MODES.map((mode) => {
            const isGate = mode.tone === 'gate';
            return (
              <article
                key={mode.id}
                className="bg-[#141B26] p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <h3
                      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-sm text-[11px] font-semibold uppercase tracking-[0.11em] border ${
                        isGate
                          ? 'bg-[#FCD34D]/10 text-[#FCD34D] border-[#FCD34D]/30'
                          : 'bg-[#7DD3FC]/10 text-[#7DD3FC] border-[#7DD3FC]/30'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 ${isGate ? 'bg-[#FCD34D]' : 'bg-[#7DD3FC]'}`}
                      />
                      {mode.code} · {mode.title}
                    </h3>
                    <span className="text-[12px] text-[#94A3B8]">{mode.subtitle}</span>
                  </div>

                  <p className="text-[14px] text-[#94A3B8] pb-5 mb-6 border-b border-hairline">
                    {mode.blastRadius}
                  </p>

                  <ol className="space-y-3.5">
                    {mode.steps.map((step, index) => (
                      <li key={step} className="flex items-start gap-3.5 text-[14px] leading-[1.6] text-[#CBD5E1]">
                        <span
                          className={`tnum text-[12px] font-semibold pt-0.5 shrink-0 ${
                            isGate ? 'text-[#FCD34D]' : 'text-[#7DD3FC]'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 pt-4 border-t border-hairline flex items-center justify-between gap-3 text-[12px] text-[#94A3B8]">
                  <span className="tnum font-medium text-[#CBD5E1]">
                    {mode.steps.length} steps
                  </span>
                  <span>
                    {isGate ? '3-gate launch sign-off' : 'Fast security sanity check'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Studio Discipline Rule */}
        <p className="mt-5 text-[13px] leading-relaxed text-[#94A3B8]">
          Artifacts over endless threads. Security, Privacy &amp; Governance, and QA Release Gates
          can block critical risks. Only CEO Furqan can override a gate.
        </p>
      </div>
    </section>
  );
}
