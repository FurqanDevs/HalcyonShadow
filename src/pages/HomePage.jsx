import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { CalmBeaconMark } from '../components/CalmBeaconLogo';
import OperatingModelSection from '../components/OperatingModelSection';
import RosterSection from '../components/RosterSection';
import Roam50Showcase from '../components/Roam50Showcase';
import { STUDIO_META, MISSION_STATEMENT, TEAM_ROSTER } from '../data/studioData';
import { withBase } from '../utils/paths';

export default function HomePage() {
  const totalAgentsLabel = String(TEAM_ROSTER.length).padStart(2, '0');
  const gateCountLabel = String(TEAM_ROSTER.filter((a) => a.category === 'gate').length).padStart(2, '0');

  return (
    <>
      {/* 1. Studio Hero */}
      <section aria-labelledby="hero-heading" className="pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 border-b border-strong">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] mb-5">
                <span aria-hidden="true" className="w-6 h-px bg-[#7DD3FC]" />
                <span>{STUDIO_META.heroEyebrow}</span>
              </p>

              <h1
                id="hero-heading"
                className="font-display text-[38px] sm:text-[50px] lg:text-[62px] font-semibold leading-[1.06] tracking-[-0.032em] text-white max-w-[16ch]"
              >
                {STUDIO_META.heroHeadline}
              </h1>

              <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.65] text-[#CBD5E1] max-w-[54ch]">
                {STUDIO_META.heroSubheadline}
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <a
                  href={withBase('#roster')}
                  className="min-h-[48px] px-6 rounded-sm bg-[#7DD3FC] hover:bg-[#BAE6FD] text-[#0B101B] font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <span>Meet the Studio</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={withBase('about/')}
                  className="min-h-[48px] px-6 rounded-sm bg-[#141B26] hover:bg-[#1A2332] text-[#F8FAFC] border border-[#3B4D6B]/80 hover:border-[#7DD3FC]/70 font-medium text-[15px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet Architectural Calm Beacon Emblem Plate (Abyss stage preserves #141B26 disc) */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="w-full max-w-[280px] sm:max-w-[300px] border border-hairline bg-[#141B26]">
                <div className="bg-[#0B101B] p-8 sm:p-10 flex items-center justify-center">
                  <CalmBeaconMark className="w-36 h-36 sm:w-44 sm:h-44" />
                </div>
                <div className="px-6 py-4 border-t border-hairline text-center space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8FAFC]">
                    Calm Beacon™
                  </p>
                  <p className="tnum text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                    {STUDIO_META.foundedShort}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission Statement (Prominent Monograph Thesis Band) */}
      <section aria-labelledby="mission-heading" className="py-16 sm:py-20 lg:py-24 border-b border-hairline bg-[#141B26]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-3 space-y-4">
              <p className="tnum text-[12px] font-medium uppercase tracking-[0.12em] text-[#94A3B8]">
                01 <span aria-hidden="true" className="text-[#475569] mx-1">/</span> {MISSION_STATEMENT.eyebrow}
              </p>
              <dl className="grid grid-cols-3 lg:grid-cols-1 gap-4 pt-3 border-t border-hairline">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">Helm</dt>
                  <dd className="mt-1">
                    <span className="tnum font-display text-[20px] font-semibold text-white leading-none block">
                      01
                    </span>
                    <span className="text-[12px] text-[#CBD5E1] mt-1 block">Human CEO</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">Bench</dt>
                  <dd className="mt-1">
                    <span className="tnum font-display text-[20px] font-semibold text-white leading-none block">
                      {totalAgentsLabel}
                    </span>
                    <span className="text-[12px] text-[#CBD5E1] mt-1 block">AI Agents</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">Veto</dt>
                  <dd className="mt-1">
                    <span className="tnum font-display text-[20px] font-semibold text-[#FCD34D] leading-none block">
                      {gateCountLabel}
                    </span>
                    <span className="text-[12px] text-[#CBD5E1] mt-1 block">Release Gates</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-9 border-l-2 border-[#7DD3FC] pl-5 sm:pl-8 lg:pl-10 space-y-5">
              <h2 id="mission-heading" className="sr-only">
                Halcyon Shadow Mission Statement
              </h2>
              <p className="font-display text-[21px] sm:text-[24px] lg:text-[26px] font-medium leading-[1.5] tracking-[-0.015em] text-[#CBD5E1] max-w-[54ch]">
                {MISSION_STATEMENT.leadStart}
                <strong className="font-semibold text-white">{MISSION_STATEMENT.leadHighlight1}</strong>
                {MISSION_STATEMENT.leadMiddle}
                <strong className="font-semibold text-white">{MISSION_STATEMENT.leadHighlight2}</strong>
                {MISSION_STATEMENT.leadEnd}
              </p>
              <p className="text-[16px] leading-[1.7] text-[#CBD5E1] max-w-[62ch]">
                {MISSION_STATEMENT.supporting}
              </p>
              <div className="pt-1">
                <a
                  href={withBase('about/')}
                  className="min-h-[44px] inline-flex items-center gap-2 text-[14px] font-medium text-[#7DD3FC] hover:text-white underline decoration-[#3B4D6B] hover:decoration-[#7DD3FC] underline-offset-4 transition-colors duration-150"
                >
                  <span>Read the Halcyon &amp; Shadow origin story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two-Speed Operating Model */}
      <OperatingModelSection />

      {/* 4. Leadership & 13-Agent Roster */}
      <RosterSection />

      {/* 5. Featured Shipped Product (Roam50) */}
      <Roam50Showcase />

      {/* 6. Closing Story Bridge */}
      <section aria-labelledby="story-bridge-heading" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="bg-[#141B26] border border-hairline p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-[56ch]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                {STUDIO_META.founded}
              </p>
              <h2
                id="story-bridge-heading"
                className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.018em] text-white"
              >
                Why “Halcyon” and why “Shadow”?
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#CBD5E1]">
                From the winter-solstice kingfisher calming the sea to an agentic studio guided by a
                human founder. Explore the etymology and principles behind Halcyon Shadow.
              </p>
            </div>
            <a
              href={withBase('about/')}
              className="min-h-[48px] px-6 rounded-sm bg-[#0B101B] hover:bg-[#1A2332] text-white border border-[#3B4D6B]/80 hover:border-[#7DD3FC]/70 font-medium text-[15px] inline-flex items-center justify-center gap-2 shrink-0 transition-colors duration-150"
            >
              <span>Read Our Story</span>
              <ArrowRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
