import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { CalmBeaconMark } from '../components/CalmBeaconLogo';
import {
  STUDIO_META,
  MISSION_STATEMENT,
  ABOUT_CONTENT,
  SHIPPED_WORK,
} from '../data/studioData';
import { withBase } from '../utils/paths';

export default function AboutPage() {
  const { emblemNote } = ABOUT_CONTENT;

  return (
    <>
      {/* 1. Editorial Monograph Hero */}
      <section aria-labelledby="about-heading" className="pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-strong">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-[#94A3B8]">
            <ol className="inline-flex items-center gap-2">
              <li>
                <a
                  href={withBase('')}
                  className="inline-flex items-center min-h-[44px] min-w-[44px] -my-2 hover:text-[#7DD3FC] transition-colors duration-150"
                >
                  Studio
                </a>
              </li>
              <li aria-hidden="true" className="text-[#475569]">
                /
              </li>
              <li aria-current="page" className="text-[#F8FAFC]">
                About
              </li>
            </ol>
          </nav>

          <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] mb-4">
            <span aria-hidden="true" className="w-6 h-px bg-[#7DD3FC]" />
            <span>{ABOUT_CONTENT.eyebrow}</span>
          </p>

          <h1
            id="about-heading"
            className="font-display text-[34px] sm:text-[46px] lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.028em] text-white max-w-[20ch]"
          >
            {ABOUT_CONTENT.headline}
          </h1>

          {/* Canonical Mission Statement Pull-Quote */}
          <div className="mt-10 border-l-2 border-[#7DD3FC] pl-5 sm:pl-8 max-w-[65ch] space-y-4">
            <p className="font-display text-[20px] sm:text-[23px] font-medium leading-[1.52] tracking-[-0.012em] text-[#CBD5E1]">
              {MISSION_STATEMENT.leadStart}
              <strong className="font-semibold text-white">{MISSION_STATEMENT.leadHighlight1}</strong>
              {MISSION_STATEMENT.leadMiddle}
              <strong className="font-semibold text-white">{MISSION_STATEMENT.leadHighlight2}</strong>
              {MISSION_STATEMENT.leadEnd}
            </p>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
              {STUDIO_META.motto}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Lexicographical Diptych: Hal·cy·on & Shad·ow */}
      <section aria-labelledby="etymology-heading" className="py-16 sm:py-20 lg:py-24 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#94A3B8]">
                The Meaning Behind the Name
              </p>
              <h2
                id="etymology-heading"
                className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.18] tracking-[-0.022em] text-white mt-1.5"
              >
                Two words, one deliberate balance.
              </h2>
            </div>
            <p className="tnum text-[12px] uppercase tracking-[0.12em] text-[#94A3B8]">
              {STUDIO_META.founded}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline border border-hairline">
            {ABOUT_CONTENT.etymology.map((entry) => (
              <article key={entry.numeral} className="bg-[#141B26] p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                      {entry.meta}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#7DD3FC]">
                      {entry.tag}
                    </span>
                  </div>

                  {/* Dictionary Headword with Screen-Reader-Clean Syllables */}
                  <h3 className="font-display text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.025em] text-white">
                    <span className="sr-only">{entry.headwordParts.join('')}</span>
                    <span aria-hidden="true">
                      {entry.headwordParts.map((part, idx) => (
                        <React.Fragment key={part}>
                          {part}
                          {idx < entry.headwordParts.length - 1 && (
                            <span className="text-[#3B4D6B] mx-0.5">·</span>
                          )}
                        </React.Fragment>
                      ))}
                    </span>
                  </h3>

                  <p className="mt-2 flex items-center gap-2.5 text-[14px]">
                    <span className="text-[#7DD3FC] font-sans tracking-[0.02em]">{entry.phonetic}</span>
                    <span className="italic text-[#94A3B8]">{entry.partOfSpeech}</span>
                  </p>

                  <div className="my-6 h-px bg-hairline" aria-hidden="true" />

                  <ol className="space-y-3.5">
                    {entry.senses.map((sense, idx) => (
                      <li key={sense} className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#F8FAFC]">
                        <span className="tnum text-[13px] font-semibold text-[#94A3B8] pt-0.5 shrink-0">
                          {idx + 1}.
                        </span>
                        <span>{sense}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="mt-7 pt-5 border-t border-hairline text-[14px] leading-[1.7] text-[#CBD5E1]">
                  {entry.narrative}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Monograph Essay + Sticky Chapter Rail (Strict 65ch Prose Measure) */}
      <section aria-label="Studio Origin and Philosophy" className="py-16 sm:py-20 lg:py-24 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sticky Roman-Numeral Chapter Rail */}
            <aside aria-label="Essay chapters" className="lg:col-span-3">
              <div className="lg:sticky lg:top-24 lg:border-l lg:border-hairline lg:pl-4 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8] mb-3">
                  Monograph Contents
                </p>
                <ul className="flex flex-wrap lg:flex-col gap-2 lg:gap-1">
                  {ABOUT_CONTENT.chapters.map((chapter) => (
                    <li key={chapter.id}>
                      <a
                        href={`#${chapter.id}`}
                        className="min-h-[44px] lg:min-h-[38px] px-3 lg:px-0 inline-flex items-center gap-2 text-[13px] text-[#CBD5E1] hover:text-[#7DD3FC] border border-hairline lg:border-0 rounded-sm transition-colors duration-150"
                      >
                        <span className="tnum text-[#7DD3FC] font-medium">{chapter.numeral}</span>
                        <span>{chapter.shortTitle}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`#${emblemNote.id}`}
                      className="min-h-[44px] lg:min-h-[38px] px-3 lg:px-0 inline-flex items-center gap-2 text-[13px] text-[#CBD5E1] hover:text-[#7DD3FC] border border-hairline lg:border-0 rounded-sm transition-colors duration-150"
                    >
                      <span className="tnum text-[#7DD3FC] font-medium">{emblemNote.numeral}</span>
                      <span>{emblemNote.shortTitle}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Primary Reading Track (Strict 65ch) */}
            <div className="lg:col-span-9 space-y-14">
              {ABOUT_CONTENT.chapters.map((chapter) => (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  className="max-w-[65ch] scroll-mt-24 space-y-4"
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                    {chapter.numeral} {chapter.shortTitle}
                  </p>
                  <h2 className="font-display text-[24px] sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
                    {chapter.heading}
                  </h2>
                  <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.72] text-[#CBD5E1]">
                    {chapter.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}

              {/* Chapter IV: Calm Beacon Emblem Specimen */}
              <article
                id={emblemNote.id}
                className="scroll-mt-24 bg-[#141B26] border border-hairline p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-4 bg-[#0B101B] border border-hairline p-8 flex items-center justify-center">
                    <CalmBeaconMark className="w-32 h-32 sm:w-36 sm:h-36" />
                  </div>

                  <div className="md:col-span-8 space-y-4">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                      {emblemNote.numeral} {emblemNote.eyebrow}
                    </p>
                    <h2 className="font-display text-[22px] sm:text-[26px] font-semibold leading-[1.2] tracking-[-0.018em] text-white">
                      {emblemNote.heading}
                    </h2>
                    <p className="text-[15px] leading-[1.7] text-[#CBD5E1] max-w-[58ch]">
                      {emblemNote.description}
                    </p>

                    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                      {emblemNote.swatches.map((swatch) => (
                        <div key={swatch.hex} className="bg-[#0B101B] border border-hairline p-3 space-y-2">
                          <div
                            aria-hidden="true"
                            className={`w-6 h-6 border border-[#3B4D6B]/60 ${swatch.bgClass}`}
                          />
                          <div>
                            <dt className="text-[12px] font-semibold text-[#F8FAFC]">
                              {swatch.name}
                            </dt>
                            <dd className="tnum text-[11px] font-mono text-[#94A3B8] mt-0.5">
                              {swatch.hex}
                            </dd>
                            <dd className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                              {swatch.role}
                            </dd>
                          </div>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </article>

              {/* Closing Manifesto Anchor & Navigation */}
              <div className="pt-4 border-t border-hairline max-w-[65ch] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <a
                  href={withBase('#roster')}
                  className="min-h-[48px] px-5 rounded-sm bg-[#141B26] hover:bg-[#1A2332] text-[#F8FAFC] border border-[#3B4D6B]/80 hover:border-[#7DD3FC]/70 font-medium text-[14px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <ArrowLeft className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                  <span>Meet the Studio &amp; Team</span>
                </a>
                <a
                  href={SHIPPED_WORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 rounded-sm bg-[#7DD3FC] hover:bg-[#BAE6FD] text-[#0B101B] font-semibold text-[14px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <span>{SHIPPED_WORK.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
