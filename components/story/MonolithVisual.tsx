'use client'

import { useState } from 'react'

const MONOLITH_BROWSERS = [
  { name: 'Chrome', engine: 'Blink + V8', owner: 'Google (Ad Empire)' },
  { name: 'Edge', engine: 'Blink + V8', owner: 'Microsoft (Chromium Fork)' },
  { name: 'Brave', engine: 'Blink + V8', owner: 'Chromium Wrapper' },
  { name: 'Arc', engine: 'Blink + V8', owner: 'Chromium Wrapper' },
  { name: 'Opera', engine: 'Blink + V8', owner: 'Chromium Wrapper' },
  { name: 'Vivaldi', engine: 'Blink + V8', owner: 'Chromium Wrapper' },
]

export function MonolithVisual() {
  const [view, setView] = useState<'illusion' | 'reality'>('reality')

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300 mb-1">
            Architecture X-Ray
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            The Browser Monoculture vs. True Independence
          </h3>
        </div>

        <div
          role="group"
          aria-label="Toggle architecture comparison view"
          className="inline-flex rounded-full border border-slate-700/80 bg-slate-950/80 p-1 self-start"
        >
          <button
            type="button"
            onClick={() => setView('illusion')}
            className={`rounded-full px-4 py-1.5 text-xs font-mono transition-colors ${
              view === 'illusion'
                ? 'bg-slate-700 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            The Illusion
          </button>
          <button
            type="button"
            onClick={() => setView('reality')}
            className={`rounded-full px-4 py-1.5 text-xs font-mono transition-colors ${
              view === 'reality'
                ? 'bg-sky-400 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Under the Hood
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* The Monolith Side */}
        <div className="lg:col-span-7 rounded-2xl border border-rose-500/25 bg-slate-950/75 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-rose-300">
                Status Quo · The Monolith
              </span>
              <span className="rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-0.5 font-mono text-xs text-rose-200">
                {view === 'illusion' ? '6 "Different" Choices' : '1 Corporate Engine'}
              </span>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6" role="list">
              {MONOLITH_BROWSERS.map((b) => (
                <li
                  key={b.name}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3 transition-colors"
                >
                  <div className="font-semibold text-sm text-slate-100">{b.name}</div>
                  <div className="font-mono text-xs text-slate-400 mt-0.5">
                    {view === 'illusion' ? 'Custom UI Skin' : b.engine}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Converging Funnel Bar */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="mx-auto mb-3 flex justify-around px-6"
            >
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className={`block h-6 w-px transition-colors duration-300 ${
                    view === 'reality' ? 'bg-rose-400/70' : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
            <div
              className={`rounded-xl border p-4 transition-all duration-300 ${
                view === 'reality'
                  ? 'border-rose-400/50 bg-rose-950/35'
                  : 'border-slate-700/80 bg-slate-900/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-display font-bold text-base text-white">
                    {view === 'reality'
                      ? 'Single Monolith: Blink + V8 (Chromium)'
                      : 'Marketed as "Choice"'}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {view === 'reality'
                      ? 'One ad-tech giant dictates web standards, manifest rules, tracking surfaces, and telemetry norms.'
                      : 'Swap the toolbar, change the icon — yet underneath, almost every browser runs the exact same corporate code.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HiWave Breakaway Side */}
        <div className="lg:col-span-5 glass-panel-wave rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl"
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                The Breakaway · Independent
              </span>
              <span className="rounded-full border border-cyan-300/40 bg-cyan-400/15 px-2.5 py-0.5 font-mono text-xs text-cyan-200">
                0% Chromium
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-sky-400/35 bg-slate-950/65 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-white">RustKit Engine</span>
                  <span className="font-mono text-xs text-sky-300">Rendering · Metal GPU</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Original HTML5, CSS3, layout, text shaping & compositor written in Rust.
                </p>
              </div>

              <div className="rounded-xl border border-amber-400/35 bg-slate-950/65 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-white">Striped Gorilla VM</span>
                  <span className="font-mono text-xs text-amber-300">JS Engine · 96.75%+ T262</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Forged in ~3 weeks in pure Rust. Zero V8. Zero SpiderMonkey. Zero Boa.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/35 bg-slate-950/65 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-white">Flow Shield Native</span>
                  <span className="font-mono text-xs text-emerald-300">Zero Telemetry</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Privacy enforced at the engine socket before trackers ever execute.
                </p>
              </div>
            </div>
          </div>

          <p className="relative mt-5 pt-4 border-t border-sky-400/20 text-xs font-mono text-sky-200">
            No VCs. No ad network. No overlords. Clean-slate sovereignty.
          </p>
        </div>
      </div>
    </div>
  )
}
