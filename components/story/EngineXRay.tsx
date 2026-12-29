'use client'

import { useState } from 'react'

interface StackLayer {
  id: string
  code: string
  name: string
  tagline: string
  detail: string
  statValue: string
  statLabel: string
  accent: string
  crates: string[]
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: 'gpu',
    code: 'L0 · METAL GPU',
    name: 'Native Metal Compositor & ProMotion Pacing',
    tagline: 'Built directly for Apple Silicon metal, not wrapped in Electron.',
    detail:
      'Shared process-wide Metal GPU device, pooled per-frame DrawArena buffers, 256 MiB VRAM LRU texture cache, ProMotion 120Hz frame pacing, and 40× fewer idle CPU wakes.',
    statValue: '40×',
    statLabel: 'Fewer idle CPU wakes',
    accent: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
    crates: ['rustkit-renderer', 'rustkit-compositor', 'rustkit-viewhost'],
  },
  {
    id: 'layout',
    code: 'L1 · RUSTKIT ENGINE',
    name: 'Layout Engine & Chrome 148 Parity Testing',
    tagline: 'Striking dangerously close to big tech’s flagship renderer.',
    detail:
      'Original HTML5 parser, CSS cascade, flexbox/grid layout, CoreGraphics text shaping, AVIF decoding, and same-origin iframes — continuously tested against Chrome 148 across ~100 major sites. Capture parity and live interactive rendering aren’t always identical, and closing every remaining gap is an active obsession.',
    statValue: '< 0.01%',
    statLabel: 'A/B capture drift on top sites during V1.8.0 perf overhaul',
    accent: 'text-cyan-300 border-cyan-400/40 bg-cyan-400/10',
    crates: ['rustkit-html', 'rustkit-css', 'rustkit-layout', 'rustkit-text'],
  },
  {
    id: 'runtime',
    code: 'L2 · EXECUTION',
    name: 'Striped Gorilla JS + Native WebAssembly',
    tagline: 'Zero V8. Zero SpiderMonkey. Total runtime sovereignty.',
    detail:
      'Our clean-room Rust bytecode VM runs real-world web apps alongside wasmi WebAssembly, IndexedDB 3.0, subtle.digest crypto, EventSource, and Service Workers. Both currently run interpreted — JIT compilation is next on the horizon.',
    statValue: '96.75%+',
    statLabel: 'Test262 conformance (99.94% Temporal · bytecode VM)',
    accent: 'text-amber-300 border-amber-400/40 bg-amber-400/10',
    crates: ['sg-vm', 'sg-bytecode', 'sg-builtins', 'rustkit-bindings'],
  },
  {
    id: 'network',
    code: 'L3 · NETWORK & MEDIA',
    name: 'Multiplexed HTTP/2 & Hardware VideoToolbox',
    tagline: 'Six-phase performance overhaul shipping in V1.8.0.',
    detail:
      'Persistent 64-stream HTTP/2 connection pooling, RFC 9111 shared cache, off-thread CSS parsing, and zero-copy BGRA VideoToolbox HEVC/H.264 decoding (live media playback stability across all sites remains actively in progress).',
    statValue: '~2.1×',
    statLabel: 'Faster synthetic subresource load (-85.6% TCP sockets)',
    accent: 'text-indigo-300 border-indigo-400/40 bg-indigo-400/10',
    crates: ['rustkit-http', 'rustkit-net', 'rustkit-media', 'rustkit-codecs'],
  },
  {
    id: 'shield',
    code: 'L4 · SOVEREIGN PRIVACY',
    name: 'Flow Shield & Local-First Vault',
    tagline: 'Because zero privacy is a choice we refuse to accept.',
    detail:
      'Lock-free parallel ad and tracker blocking baked straight into the engine, site-partitioned cookies, zero telemetry, zero required account, and a 28.08 MiB footprint.',
    statValue: '0 bytes',
    statLabel: 'Telemetry sent to corporate servers. Ever.',
    accent: 'text-emerald-300 border-emerald-400/40 bg-emerald-400/10',
    crates: ['hiwave-shield', 'hiwave-vault', 'hiwave-core'],
  },
]

const LIVE_PARITY_SITES = [
  { site: 'wikipedia.org', speedup: '-28.4%', diff: 'A/B verified' },
  { site: 'x.com', speedup: '-27.1%', diff: '< 0.01% drift' },
  { site: 'weather.com', speedup: '-26.0%', diff: '< 0.01% drift' },
  { site: 'apple.com', speedup: '-24.2%', diff: '< 0.01% drift' },
  { site: 'netflix.com', speedup: '-8.6%', diff: '< 0.01% drift' },
  { site: 'reddit.com', speedup: '-3.2%', diff: '< 0.01% drift' },
]

export function EngineXRay() {
  const [selectedId, setSelectedId] = useState(STACK_LAYERS[1].id)
  const layer = STACK_LAYERS.find((l) => l.id === selectedId) ?? STACK_LAYERS[0]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Layer Stack */}
        <div
          role="tablist"
          aria-label="HiWave engine architecture layers"
          aria-orientation="vertical"
          className="lg:col-span-5 flex flex-col gap-2.5"
        >
          {STACK_LAYERS.map((item, idx) => {
            const active = item.id === selectedId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`xray-tab-${item.id}`}
                aria-selected={active}
                aria-controls={`xray-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(e) => {
                  const total = STACK_LAYERS.length
                  let next = idx
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % total
                  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + total) % total
                  else if (e.key === 'Home') next = 0
                  else if (e.key === 'End') next = total - 1
                  else return
                  e.preventDefault()
                  setSelectedId(STACK_LAYERS[next].id)
                  document.getElementById(`xray-tab-${STACK_LAYERS[next].id}`)?.focus()
                }}
                className={`w-full text-left rounded-2xl border px-5 py-4 transition-all ${
                  active
                    ? 'border-sky-400/70 bg-sky-950/50 shadow-[0_0_30px_-12px_rgba(56,189,248,0.65)] translate-x-1'
                    : 'border-slate-800 bg-slate-950/65 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-widest text-sky-300">
                    {item.code}
                  </span>
                  <span className="font-mono text-xs text-slate-300">
                    {item.statValue}
                  </span>
                </div>
                <div className="font-display font-semibold text-base text-white mt-1">
                  {item.name}
                </div>
              </button>
            )
          })}
        </div>

        {/* Live Inspector Readout */}
        <div
          role="tabpanel"
          id={`xray-panel-${layer.id}`}
          aria-labelledby={`xray-tab-${layer.id}`}
          className="lg:col-span-7 glass-panel-wave rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span
                className={`inline-flex rounded-full border px-3 py-1 font-mono text-xs ${layer.accent}`}
              >
                {layer.code}
              </span>
              <span className="font-mono text-xs text-slate-400">
                HiWave V1.8.0 · 58 Rust Crates
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
              {layer.name}
            </h3>
            <p className="serif-accent text-xl sm:text-2xl text-sky-200 mb-5">
              {layer.tagline}
            </p>
            <p className="text-slate-300 leading-relaxed mb-8">{layer.detail}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-sky-400/20">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4">
              <div className="font-display text-3xl sm:text-4xl font-bold text-wave-gradient">
                {layer.statValue}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">
                {layer.statLabel}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">
                Core Rust Crates
              </div>
              <ul role="list" className="flex flex-wrap gap-1.5">
                {layer.crates.map((c) => (
                  <li
                    key={c}
                    className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-xs text-sky-200"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Live Web Proof Strip */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
              V1.8.0 Measured A/B Capture Gains
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
              Six-Phase Performance Overhaul Across Live Top-Site Captures
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-400">
            Pre-Perf vs. V1.8.0 (ab.py)
          </span>
        </div>

        <ul
          role="list"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {LIVE_PARITY_SITES.map((s) => (
            <li
              key={s.site}
              className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 text-center"
            >
              <div className="font-mono text-xs text-slate-300">{s.site}</div>
              <div className="font-display text-xl font-bold text-emerald-300 mt-1">
                {s.speedup}
              </div>
              <div className="font-mono text-[11px] text-sky-300 mt-0.5">
                {s.diff}
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Honest engineering note:</strong>{' '}
          These numbers come from automated headless capture A/B runs comparing
          V1.8.0 against pre-overhaul HiWave builds (<code className="font-mono text-slate-300">&lt; 0.01%</code>{' '}
          capture drift confirms speed gains didn’t break layout). Headless
          parity capture and interactive live browsing aren’t always identical
          — video playback and complex live-site edge cases are still being
          actively refined.
        </p>
      </div>
    </div>
  )
}
