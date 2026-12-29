'use client'

import { useState } from 'react'

const SPRINT_WEEKS = [
  {
    id: 'week-1',
    label: 'Week 1 · Days 1–7',
    headline: 'Core VM Contract, Value Representation & Safe Heap',
    metrics: 'SG0 → SG2 · sg-value, sg-heap, sg-object',
    story:
      'Defined a crisp zero-dependency engine interface (sg-engine-api) and built differential testing against V8 on day one. Engineered NaN-boxed values, a managed heap isolating all unsafe code to a single audited crate (sg-heap), and hidden-class object shapes with fast elements kinds.',
    crates: ['sg-engine-api', 'sg-value', 'sg-heap', 'sg-object', 'sg-store'],
  },
  {
    id: 'week-2',
    label: 'Week 2 · Days 8–14',
    headline: 'Bytecode Compiler, Inline-Cached VM & Full Builtins',
    metrics: 'SG3 → SG4 · sg-bytecode, sg-vm, sg-builtins',
    story:
      'Built a custom bytecode instruction set, register compiler, feedback vectors, and inline caches from scratch. Implemented BigInt arithmetic, Chrome-compatible RegExp diagnostics, original transcendental math, generators, Promises, and ECMAScript builtins in pure Rust.',
    crates: ['sg-bytecode', 'sg-vm', 'sg-builtins', 'sg-bigint', 'sg-regexp'],
  },
  {
    id: 'week-3',
    label: 'Week 3 · Days 15–21',
    headline: '96.75%+ Test262 — Matching Decades of Spec Work & Deleting Boa',
    metrics: '99,988–100,022 / 103,352 Test262 · 99.94% Temporal',
    story:
      'Added full Intl locale/collation/DateTime/DurationFormat, Temporal (99.94% pass rate), dynamic import, Stage 3 proposals, and relentless differential fuzzing. Reached the 96.75%+ Test262 conformance tier alongside V8 and SpiderMonkey, ripped Boa completely out of the tree, and shipped Striped Gorilla as HiWave’s native JS heart.',
    crates: ['sg-intl', 'sg-engine', 'sg-bench'],
  },
]

const ALL_SG_CRATES = [
  { name: 'sg-value', desc: 'Compact tagged value representation' },
  { name: 'sg-heap', desc: 'Managed GC heap (sole unsafe boundary)' },
  { name: 'sg-object', desc: 'Hidden shapes, property storage & elements' },
  { name: 'sg-bytecode', desc: 'Custom JS instruction set & compiler' },
  { name: 'sg-vm', desc: 'Bytecode VM, inline caches & microtasks' },
  { name: 'sg-builtins', desc: 'ECMAScript standard library + Temporal' },
  { name: 'sg-intl', desc: 'ECMA-402 locales, collation & formatting' },
  { name: 'sg-regexp', desc: 'RegExp syntax & Chrome-parity diagnostics' },
  { name: 'sg-bigint', desc: 'Zero-dependency arbitrary-precision ints' },
  { name: 'sg-store', desc: 'Interned strings & constant pool storage' },
  { name: 'sg-engine-api', desc: 'Leaf contract crate with zero deps' },
  { name: 'sg-engine', desc: 'Standalone shell & differential harness' },
  { name: 'sg-bench', desc: 'Deterministic opcode & allocation counters' },
]

export function StripedGorillaArena() {
  const [selectedWeek, setSelectedWeek] = useState(2)
  const current = SPRINT_WEEKS[selectedWeek]

  return (
    <div className="space-y-8">
      {/* Test262 & Time-to-Engine Visual Arena */}
      <div className="glass-panel-wave rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/12 px-3 py-1 font-mono text-xs text-amber-200 mb-4">
              <span>STRIPED GORILLA JS</span>
              <span aria-hidden="true">·</span>
              <span>80,395 LoC RUST</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              Forged in <span className="text-forge-gradient">~3 weeks</span>.{' '}
              <span className="serif-accent font-normal text-sky-200">
                ~100,000 Test262 passes.
              </span>
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Conventional wisdom said writing a spec-compliant JavaScript engine takes
              a decade and an army of compiler PhDs. Striped Gorilla reached{' '}
              <strong className="text-white">96.75%+ Test262</strong> (up to{' '}
              <strong className="text-white">96.78%</strong> across expectations) and{' '}
              <strong className="text-white">99.94% Temporal</strong> conformance in
              three relentless weeks — stepping straight into the conformance arena of
              V8 and SpiderMonkey, and powering HiWave V1.8.0 today.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-400/30 bg-slate-950/75 p-4">
                <div className="font-mono text-xs text-sky-300">Test262 Pass Rate</div>
                <div className="font-display text-3xl font-bold text-white mt-1">
                  96.75%+
                </div>
                <div className="font-mono text-xs text-slate-400 mt-0.5">
                  99,988–100,022 / 103,352
                </div>
              </div>
              <div className="rounded-2xl border border-amber-400/30 bg-slate-950/75 p-4">
                <div className="font-mono text-xs text-amber-300">ECMAScript Temporal</div>
                <div className="font-display text-3xl font-bold text-white mt-1">
                  99.94%
                </div>
                <div className="font-mono text-xs text-slate-400 mt-0.5">
                  13 bespoke sg-* crates
                </div>
              </div>
            </div>
          </div>

          {/* Visual Comparison Bars + Accessible Data Table */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/85 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
                  Spec Conformance vs. Years of Investment
                </span>
                <span className="font-mono text-xs text-cyan-300">Test262 Suite</span>
              </div>

              <div className="space-y-5" aria-hidden="true">
                {/* Striped Gorilla */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-1.5">
                    <span className="font-display font-bold text-white inline-flex items-center gap-2">
                      <span>Striped Gorilla (HiWave)</span>
                      <span className="whitespace-nowrap shrink-0 rounded bg-cyan-400/20 px-1.5 py-0.5 font-mono text-[11px] text-cyan-200">
                        ~3 WEEKS
                      </span>
                    </span>
                    <span className="font-mono text-sm font-bold text-cyan-300 whitespace-nowrap">
                      96.75%+ · ~80K LoC Rust
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-slate-800/90 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                      style={{ width: '96.75%' }}
                    />
                  </div>
                </div>

                {/* V8 */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-1.5">
                    <span className="font-display font-medium text-slate-300 inline-flex items-center gap-2">
                      <span>V8 (Google Chrome)</span>
                      <span className="whitespace-nowrap shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-400">
                        18+ YEARS
                      </span>
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      Multi-million LoC C++ · Mature multi-tier JIT
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-800/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-500/75"
                      style={{ width: '97%' }}
                    />
                  </div>
                </div>

                {/* SpiderMonkey */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-1.5">
                    <span className="font-display font-medium text-slate-300 inline-flex items-center gap-2">
                      <span>SpiderMonkey (Mozilla Firefox)</span>
                      <span className="whitespace-nowrap shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-400">
                        28+ YEARS
                      </span>
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      Multi-million LoC C++ · Mature multi-tier JIT
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-800/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-600/75"
                      style={{ width: '97%' }}
                    />
                  </div>
                </div>
              </div>

              {/* Semantic accessible table for screen readers and scannable proof */}
              <div className="mt-6 overflow-x-auto border-t border-slate-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <caption className="visually-hidden">
                    JavaScript engine creation timeline, language, and execution stage comparison
                  </caption>
                  <thead>
                    <tr className="text-slate-400 font-mono text-xs border-b border-slate-800/80">
                      <th scope="col" className="py-2.5 pr-2 sm:pr-3 font-medium">Engine</th>
                      <th scope="col" className="py-2.5 px-2 sm:px-3 font-medium">Time Forged</th>
                      <th scope="col" className="py-2.5 px-2 sm:px-3 font-medium">Language</th>
                      <th scope="col" className="py-2.5 pl-2 sm:pl-3 text-right font-medium">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    <tr className="text-white font-semibold">
                      <th scope="row" className="py-2.5 pr-2 sm:pr-3 font-semibold text-cyan-200">
                        Striped Gorilla
                      </th>
                      <td className="py-2.5 px-2 sm:px-3 font-mono text-amber-300 whitespace-nowrap">~3 weeks</td>
                      <td className="py-2.5 px-2 sm:px-3 font-mono whitespace-nowrap">Pure Rust</td>
                      <td className="py-2.5 pl-2 sm:pl-3 text-right font-mono text-cyan-300 whitespace-nowrap">
                        96.75%+ T262 (VM)
                      </td>
                    </tr>
                    <tr className="text-slate-300">
                      <th scope="row" className="py-2.5 pr-2 sm:pr-3 font-normal">V8 (Google)</th>
                      <td className="py-2.5 px-2 sm:px-3 font-mono text-slate-400 whitespace-nowrap">18+ years</td>
                      <td className="py-2.5 px-2 sm:px-3 font-mono text-slate-400 whitespace-nowrap">C++</td>
                      <td className="py-2.5 pl-2 sm:pl-3 text-right font-mono text-slate-400 whitespace-nowrap">
                        Mature JIT
                      </td>
                    </tr>
                    <tr className="text-slate-300">
                      <th scope="row" className="py-2.5 pr-2 sm:pr-3 font-normal">
                        SpiderMonkey
                      </th>
                      <td className="py-2.5 px-2 sm:px-3 font-mono text-slate-400 whitespace-nowrap">28+ years</td>
                      <td className="py-2.5 px-2 sm:px-3 font-mono text-slate-400 whitespace-nowrap">C++ / Rust</td>
                      <td className="py-2.5 pl-2 sm:pl-3 text-right font-mono text-slate-400 whitespace-nowrap">
                        Mature JIT
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-300">Scope note:</strong> Striped
                Gorilla currently runs as an interpreted bytecode VM — no JIT
                yet. What took ~3 weeks is reaching 96.75%+ ECMAScript Test262
                conformance; JIT compilation and raw Speedometer/JetStream
                benchmarks are next.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3-Week Sprint Timeline + 13-Crate Architecture Map */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300 mb-1">
              21-Day Sprint Log
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              From Empty Crate to Full Browser Takeover
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Striped Gorilla 3-week build sprint"
            className="flex flex-wrap gap-2"
          >
            {SPRINT_WEEKS.map((wk, idx) => {
              const active = idx === selectedWeek
              return (
                <button
                  key={wk.id}
                  type="button"
                  role="tab"
                  id={`sg-tab-${wk.id}`}
                  aria-selected={active}
                  aria-controls={`sg-panel-${wk.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedWeek(idx)}
                  onKeyDown={(e) => {
                    const total = SPRINT_WEEKS.length
                    let next = idx
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % total
                    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + total) % total
                    else if (e.key === 'Home') next = 0
                    else if (e.key === 'End') next = total - 1
                    else return
                    e.preventDefault()
                    setSelectedWeek(next)
                    document.getElementById(`sg-tab-${SPRINT_WEEKS[next].id}`)?.focus()
                  }}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-all ${
                    active
                      ? 'bg-sky-400 text-slate-950 font-bold shadow-[0_0_20px_rgba(56,189,248,0.45)]'
                      : 'border border-slate-700 bg-slate-900/70 text-slate-300 hover:border-sky-400/50 hover:text-white'
                  }`}
                >
                  {wk.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`sg-panel-${current.id}`}
          aria-labelledby={`sg-tab-${current.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <div className="font-mono text-xs text-amber-300 mb-2">
              {current.metrics}
            </div>
            <h4 className="font-display text-xl font-bold text-white mb-3">
              {current.headline}
            </h4>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {current.story}
            </p>
          </div>

          {/* 13-Crate Constellation highlighting crates forged in selected week */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Striped Gorilla Crate Topology (highlighted = active week)
              </span>
              <span className="font-mono text-xs text-cyan-300">13 crates</span>
            </div>
            <ul
              role="list"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5"
            >
              {ALL_SG_CRATES.map((crate) => {
                const highlighted = current.crates.includes(crate.name)
                return (
                  <li
                    key={crate.name}
                    className={`rounded-xl border px-3.5 py-2.5 transition-all ${
                      highlighted
                        ? 'border-cyan-400/60 bg-cyan-950/40 shadow-[0_0_20px_-8px_rgba(34,211,238,0.6)]'
                        : 'border-slate-800/80 bg-slate-950/50 opacity-65'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs font-bold ${
                        highlighted ? 'text-cyan-200' : 'text-slate-300'
                      }`}
                    >
                      {crate.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                      {crate.desc}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
