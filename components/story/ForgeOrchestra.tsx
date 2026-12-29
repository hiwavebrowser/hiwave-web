'use client'

import { useState } from 'react'

const FORGE_STAGES = [
  {
    id: 'vision',
    step: '01',
    title: 'One Human Architect',
    role: 'Direction, Taste & Relentless Will',
    summary:
      'Every architectural boundary, invariant, and product principle starts with a single determined builder refusing to accept the status quo.',
    artifact: '58 crates · 0 committees · 1 coherent vision',
  },
  {
    id: 'workforce',
    step: '02',
    title: '24/7 State-of-the-Art LLM Workforce',
    role: 'Parallel Spec, Parser, VM & GPU Agents',
    summary:
      'While big tech schedules quarterly alignment meetings, a small coordinated workforce of frontier LLMs writes, refactors, and verifies Rust around the clock.',
    artifact: '657,423 lines of Rust · 11,976+ commits · 2,624+ PRs',
  },
  {
    id: 'oracle',
    step: '03',
    title: 'Differential Oracles',
    role: 'Chrome 148 & V8 as Unforgiving Truth',
    summary:
      'No guesswork. Every DOM mutation, CSS cascade rule, layout box, and JavaScript bytecode result is diffed automatically against Chrome 148 and V8.',
    artifact: 'sg-diff + parity-capture · pixel + layout + style',
  },
  {
    id: 'ship',
    step: '04',
    title: 'Forged Under $10,000',
    role: 'David vs. Billion-Dollar Goliath',
    summary:
      'What cost Google years, hundreds of engineers, and hundreds of millions of dollars was forged from scratch in just over a year — starting around Christmas 2025 — for under $10,000 all-in.',
    artifact: 'Started Dec 2025 · < $10,000 all-in · 28.08 MiB DMG',
  },
]

export function ForgeOrchestra() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = FORGE_STAGES[activeIndex]

  return (
    <div className="space-y-8">
      {/* The Impossible Economics Contrast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-7 sm:p-8 border-slate-800/90">
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              The Old World · Big Tech
            </span>
            <span className="font-mono text-xs text-slate-400">Legacy Playbook</span>
          </div>
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Timeline
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-300">
                15–20 Years
              </dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Headcount
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-300">
                500+ Engineers
              </dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Capital Burned
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-300">
                $100M+
              </dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Incentive
              </dt>
              <dd className="mt-1 font-display text-xl sm:text-2xl font-bold text-rose-300">
                Ad Surveillance
              </dd>
            </div>
          </dl>
        </div>

        <div className="glass-panel-forge rounded-3xl p-7 sm:p-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full bg-amber-400/15 blur-3xl"
          />
          <div className="relative">
            <div className="flex items-center justify-between gap-2 mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300">
                The New World · HiWave Forge
              </span>
              <span className="rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-0.5 font-mono text-xs text-amber-200">
                657K+ LoC Rust · 24/7 Loop
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-200/80">
                  Timeline
                </dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  Just Over 1 Year
                </dd>
                <dd className="font-mono text-xs text-amber-200/80 mt-0.5">
                  Started Christmas 2025
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-200/80">
                  Team
                </dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  1 Human + LLMs
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-200/80">
                  Total Cost
                </dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forge-gradient">
                  &lt; $10,000
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-amber-200/80">
                  Overlords
                </dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-emerald-300">
                  Zero.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Transparent Expense Breakdown */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border-amber-400/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300 mb-1">
              Open Ledger · Real Numbers
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Where Every Dollar Actually Went (~$6,000 Spent, Safely Under $10,000)
            </h3>
          </div>
          <span className="inline-flex items-center self-start md:self-auto rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs text-emerald-200">
            $0 Paid for API Tokens
          </span>
        </div>

        {/* Visual Split Bar */}
        <div className="mb-6" aria-hidden="true">
          <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-cyan-400"
              style={{ width: '50%' }}
            />
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-orange-400"
              style={{ width: '50%' }}
            />
          </div>
          <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[11px] text-slate-400">
            <span className="text-sky-300">~50% Dedicated Hardware (Mac Studio)</span>
            <span className="text-amber-300">~50% Flat LLM Plan Subscriptions</span>
            <span className="text-emerald-300">0% Pay-Per-Token Burn</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-sky-400/30 bg-slate-950/75 p-5">
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-sky-300">
                Build &amp; Test Machine
              </span>
              <span className="font-display text-2xl font-bold text-white">
                ~$3,000
              </span>
            </div>
            <h4 className="font-display font-semibold text-base text-white mb-1.5">
              One Mac Studio
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Half the entire budget bought permanent silicon — a dedicated Mac
              Studio compiling Rust, running Chrome 148 visual parity suites,
              and grinding Test262 around the clock.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/30 bg-slate-950/75 p-5">
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-amber-300">
                AI Workforce Plans
              </span>
              <span className="font-display text-2xl font-bold text-white">
                ~$3,000
              </span>
            </div>
            <h4 className="font-display font-semibold text-base text-white mb-1.5">
              Gemini · Codex · Claude · Grok
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              The other half was plain flat-rate plan subscriptions across
              Gemini, Codex, Claude, and Grok — orchestrated together like a
              relentless multi-specialist engineering team.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/35 bg-emerald-950/20 p-5">
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                Pay-Per-Token APIs
              </span>
              <span className="font-display text-2xl font-bold text-emerald-300">
                $0
              </span>
            </div>
            <h4 className="font-display font-semibold text-base text-white mb-1.5">
              Never Threw Tokens at the Problem
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              We never paid for raw API tokens and never brute-forced our way
              out of hard bugs. Clear specs, tight architecture, and unforgiving
              differential tests beat reckless burn every time.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Round-the-Clock Cycle */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300 mb-1">
              How It Happened · Interactive Loop
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Inside the Round-the-Clock Development Cycle
            </h3>
          </div>
          <p className="font-mono text-xs text-slate-400">
            Select any phase to inspect the workflow
          </p>
        </div>

        <div
          role="tablist"
          aria-label="HiWave development cycle phases"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6"
        >
          {FORGE_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`forge-tab-${stage.id}`}
                aria-selected={isSelected}
                aria-controls={`forge-panel-${stage.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  const total = FORGE_STAGES.length
                  let next = idx
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % total
                  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + total) % total
                  else if (e.key === 'Home') next = 0
                  else if (e.key === 'End') next = total - 1
                  else return
                  e.preventDefault()
                  setActiveIndex(next)
                  document.getElementById(`forge-tab-${FORGE_STAGES[next].id}`)?.focus()
                }}
                className={`text-left rounded-2xl border p-4 transition-all ${
                  isSelected
                    ? 'border-amber-400/70 bg-amber-400/12 shadow-[0_0_28px_-10px_rgba(251,191,36,0.5)]'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? 'text-amber-300' : 'text-slate-400'
                    }`}
                  >
                    PHASE {stage.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? 'bg-amber-300' : 'bg-slate-700'
                    }`}
                  />
                </div>
                <div className="font-display font-semibold text-sm sm:text-base text-white">
                  {stage.title}
                </div>
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`forge-panel-${active.id}`}
          aria-labelledby={`forge-tab-${active.id}`}
          className="rounded-2xl border border-slate-800/90 bg-slate-950/80 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-300 mb-1.5">
              {active.role}
            </p>
            <h4 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
              {active.title}
            </h4>
            <p className="text-slate-300 leading-relaxed">{active.summary}</p>
          </div>
          <div className="shrink-0 rounded-xl border border-amber-400/30 bg-amber-950/25 px-5 py-4">
            <div className="font-mono text-xs uppercase tracking-wider text-amber-300 mb-1">
              Verified Telemetry
            </div>
            <div className="font-mono text-sm text-white">{active.artifact}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
