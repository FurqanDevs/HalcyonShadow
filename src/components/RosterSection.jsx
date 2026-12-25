import React, { useState, useMemo } from 'react';
import { Shield } from 'lucide-react';
import {
  LEADERSHIP,
  AI_TEAM_DISCLOSURE,
  TEAM_ROSTER,
  ROSTER_FILTERS,
} from '../data/studioData';

export default function RosterSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const totalAgents = TEAM_ROSTER.length;

  const filterCounts = useMemo(
    () => ({
      all: totalAgents,
      orchestrator: TEAM_ROSTER.filter((a) => a.category === 'orchestrator').length,
      specialist: TEAM_ROSTER.filter((a) => a.category === 'specialist').length,
      gate: TEAM_ROSTER.filter((a) => a.category === 'gate').length,
    }),
    [totalAgents],
  );

  const visibleAgents = useMemo(() => {
    if (activeFilter === 'all') return TEAM_ROSTER;
    return TEAM_ROSTER.filter((agent) => agent.category === activeFilter);
  }, [activeFilter]);

  const gridColsClass =
    visibleAgents.length === 1
      ? 'grid-cols-1'
      : visibleAgents.length === 3
        ? 'grid-cols-1 md:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="roster"
      aria-labelledby="roster-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-hairline scroll-mt-16 lg:scroll-mt-[72px]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Editorial Index Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-10">
          <div className="lg:col-span-3">
            <p className="tnum text-[12px] font-medium uppercase tracking-[0.12em] text-[#94A3B8]">
              03 <span aria-hidden="true" className="text-[#475569] mx-1">/</span> Leadership &amp; Team
            </p>
          </div>
          <div className="lg:col-span-9 space-y-3">
            <h2
              id="roster-heading"
              className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.18] tracking-[-0.022em] text-white"
            >
              One human helm. Thirteen specialized AI agents.
            </h2>
            {/* Claire Clause Gate Condition 2: Prominent, unmistakable disclosure above the grid */}
            <p className="text-[15px] leading-[1.65] text-[#CBD5E1] max-w-[65ch]">
              {AI_TEAM_DISCLOSURE}
            </p>
          </div>
        </div>

        {/* Tier 1: Elevated Human Executive Helm Band (Never flattened into the 13-agent grid) */}
        <article
          aria-label="Founder and CEO Furqan"
          className="bg-[#1A2332] border border-hairline border-l-2 border-l-[#7DD3FC] p-6 sm:p-8 lg:p-10 mb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="tnum text-[12px] font-semibold tracking-[0.08em] text-[#7DD3FC]">
                  {LEADERSHIP.index}
                </span>
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm text-[11px] font-semibold uppercase tracking-[0.11em] bg-[#7DD3FC]/10 text-[#7DD3FC] border border-[#7DD3FC]/35">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC]" />
                  {LEADERSHIP.badge}
                </span>
              </div>
              <h3 className="font-display text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-white pt-1">
                {LEADERSHIP.name}
              </h3>
              <p className="text-[14px] font-medium text-[#CBD5E1]">{LEADERSHIP.title}</p>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-hairline lg:pl-10 space-y-5">
              <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#F8FAFC] max-w-[58ch]">
                {LEADERSHIP.mandate}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="CEO responsibilities">
                {LEADERSHIP.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="px-3 py-1.5 text-[12px] font-medium text-[#CBD5E1] bg-[#0B101B] border border-hairline rounded-sm"
                  >
                    {pillar}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <p className="text-[13px] font-medium uppercase tracking-[0.1em] text-[#94A3B8]">
            AI Agent Bench{' '}
            <span className="tnum text-[#CBD5E1] ml-1">
              ({visibleAgents.length} of {totalAgents})
            </span>
          </p>
          <div
            role="group"
            aria-label="Filter AI agents by role"
            className="flex flex-wrap gap-2"
          >
            {ROSTER_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              const count = filterCounts[filter.id] ?? 0;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[44px] px-3.5 rounded-sm text-[13px] border transition-colors duration-150 tnum ${
                    active
                      ? 'bg-[#1A2332] text-white border-[#7DD3FC] font-semibold'
                      : 'bg-[#141B26] text-[#CBD5E1] border-strong font-medium hover:border-[#7DD3FC]/70 hover:text-white'
                  }`}
                >
                  <span>{filter.label}</span>{' '}
                  <span className={active ? 'text-[#7DD3FC]' : 'text-[#94A3B8]'}>({count})</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Showing {visibleAgents.length} of {totalAgents} AI agents
          </p>
        </div>

        {/* Tier 2: Hairline-Divided 13-Agent Architectural Ledger */}
        {visibleAgents.length === 0 ? (
          <div className="bg-[#141B26] border border-hairline p-8 text-center space-y-4">
            <p className="text-[15px] text-[#CBD5E1]">No agents match the selected filter.</p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="min-h-[44px] px-4 rounded-sm bg-[#1A2332] text-white border border-[#7DD3FC] text-[13px] font-semibold"
            >
              Show all {totalAgents} agents
            </button>
          </div>
        ) : (
          <div className={`grid ${gridColsClass} gap-px bg-hairline border border-hairline`}>
            {visibleAgents.map((agent) => {
              const isGate = agent.category === 'gate';
              const isOrchestrator = agent.category === 'orchestrator';
              return (
                <article
                  key={agent.id}
                  className={`p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 ${
                    isGate
                      ? 'bg-[#141B26] hover:bg-[#1A2332] border-t-2 border-t-[#FCD34D]/70'
                      : 'bg-[#0B101B] hover:bg-[#141B26]'
                  }`}
                >
                <div>
                  {/* Top Meta Row: Index + Explicit AI Agent / Gate Classification */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`tnum text-[13px] font-semibold tracking-[0.04em] ${
                        isGate
                          ? 'text-[#FCD34D]'
                          : isOrchestrator
                            ? 'text-[#7DD3FC]'
                            : 'text-[#94A3B8]'
                      }`}
                    >
                      {agent.number}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-[11px] font-medium tracking-[0.06em] uppercase border ${
                        isGate
                          ? 'bg-[#FCD34D]/10 text-[#FCD34D] border-[#FCD34D]/30'
                          : isOrchestrator
                            ? 'bg-[#7DD3FC]/10 text-[#7DD3FC] border-[#7DD3FC]/30'
                            : 'bg-[#141B26] text-[#CBD5E1] border-hairline'
                      }`}
                    >
                      {isGate && <Shield className="w-3 h-3 shrink-0" aria-hidden="true" />}
                      {agent.badge}
                    </span>
                  </div>

                  {/* Identity */}
                  <h3 className="font-display text-[18px] font-semibold leading-[1.3] tracking-[-0.014em] text-white">
                    {agent.name}
                  </h3>
                  <p
                    className={`text-[13px] font-medium mt-1 ${
                      isOrchestrator
                        ? 'text-[#7DD3FC]'
                        : isGate
                          ? 'text-[#F8FAFC]'
                          : 'text-[#CBD5E1]'
                    }`}
                  >
                    {agent.role}
                  </p>

                  {/* Craft Mandate */}
                  <p className="mt-3.5 text-[14px] leading-[1.6] text-[#CBD5E1]">
                    {agent.mandate}
                  </p>
                </div>

                {/* Deliverables Ledger Line (Zero third-party company names) */}
                <p className="mt-5 pt-4 border-t border-hairline text-[12px] text-[#94A3B8]">
                  {agent.deliverables}
                </p>
              </article>
            );
          })}
          {visibleAgents.length === totalAgents && (
            <aside
              aria-label="Practice through production"
              className="flex flex-col justify-between bg-[#0B101B] p-6 sm:p-7 md:col-span-1 lg:col-span-2 text-[#94A3B8]"
            >
              <div className="space-y-3">
                <span className="tnum text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC] block">
                  Practice Through Production
                </span>
                <p className="text-[14px] leading-[1.68] text-[#CBD5E1] max-w-[48ch]">
                  Every agent pairs with Orchestrator 01 and ships through Release Gates 09, 10,
                  and 11 under CEO Furqan. Halcyon Shadow runs as an active studio to practice
                  applied AI craft on real software.
                </p>
              </div>
              <p className="tnum mt-5 pt-4 border-t border-hairline text-[12px] text-[#94A3B8]">
                01 Human CEO · {String(totalAgents).padStart(2, '0')} AI Agents · 03 Release Gates
              </p>
            </aside>
          )}
          {visibleAgents.length === 9 && (
            <div
              aria-hidden="true"
              className="hidden md:flex lg:hidden flex-col justify-between bg-[#0B101B] p-6 sm:p-7 text-[#94A3B8]"
            >
              <div className="space-y-3">
                <span className="tnum text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] block">
                  Studio Discipline
                </span>
                <p className="text-[13px] leading-[1.65] max-w-[30ch]">
                  All 9 build and craft specialists pair with Orchestrator 01 and ship through
                  Release Gates 09, 10, and 11 under CEO Furqan.
                </p>
              </div>
              <p className="tnum mt-5 pt-4 border-t border-hairline text-[12px] text-[#94A3B8]">
                09 Specialists · 03 Release Gates
              </p>
            </div>
          )}
        </div>
        )}

        {/* Architectural Gate Footnote */}
        <p className="mt-5 text-[13px] leading-relaxed text-[#94A3B8] flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-1.5 w-1.5 h-1.5 bg-[#FCD34D] shrink-0"
          />
          <span>
            <strong className="font-semibold text-[#F8FAFC]">Release Gates (09, 10, 11)</strong>{' '}
            hold blocking veto authority across security, privacy &amp; governance, and quality.
            Only the human CEO can override a gate.
          </span>
        </p>
      </div>
    </section>
  );
}
