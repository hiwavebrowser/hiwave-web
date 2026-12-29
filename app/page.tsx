import Link from 'next/link'
import { HiWaveMark } from '@/components/story/HiWaveMark'
import { ScrollProgressFallback, WaveCanvas } from '@/components/story/WaveCanvas'
import { MonolithVisual } from '@/components/story/MonolithVisual'
import { ForgeOrchestra } from '@/components/story/ForgeOrchestra'
import { StripedGorillaArena } from '@/components/story/StripedGorillaArena'
import { EngineXRay } from '@/components/story/EngineXRay'

const LATEST_DMG_URL =
  'https://github.com/hiwavebrowser/hiwave-macos/releases/download/V1.8.0/HiWave-1.8.0-arm64.dmg'
const LATEST_RELEASE_URL =
  'https://github.com/hiwavebrowser/hiwave-macos/releases/tag/V1.8.0'
const GITHUB_SOURCE_URL = 'https://github.com/hiwavebrowser/hiwave-macos'
const GITHUB_ORG_URL = 'https://github.com/hiwavebrowser'

function DownloadArrowIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  )
}

function GitHubMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function AppleLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-abyss)] text-[var(--text-primary)]">
      <a href="#main-content" className="skip-link">
        Skip to main story
      </a>

      <ScrollProgressFallback />

      {/* Floating Glass Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 py-3.5">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-white no-underline group"
          >
            <HiWaveMark className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-lg font-bold tracking-tight">
              HiWave
            </span>
            <span className="hidden sm:inline-block rounded-full border border-sky-400/35 bg-sky-400/10 px-2 py-0.5 font-mono text-[11px] text-sky-200">
              V1.8.0
            </span>
          </a>

          <nav
            aria-label="Primary story chapters"
            className="hidden md:flex items-center gap-7 text-sm text-slate-300"
          >
            <a href="#monolith" className="hover:text-white transition-colors">
              The Monolith
            </a>
            <a href="#forge" className="hover:text-white transition-colors">
              The Forge
            </a>
            <a href="#striped-gorilla" className="hover:text-white transition-colors">
              Striped Gorilla
            </a>
            <a href="#engine" className="hover:text-white transition-colors">
              RustKit
            </a>
            <a href="#manifesto" className="hover:text-white transition-colors">
              Manifesto
            </a>
            <Link href="/join" className="text-amber-200 hover:text-white transition-colors">
              Be a Part of It
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={GITHUB_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HiWave source code on GitHub"
              className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/70 p-2 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
            >
              <GitHubMark className="w-4 h-4" />
            </a>
            <a
              href="#download"
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300"
            >
              <span>Get HiWave</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* ============================================================
            CHAPTER 0 — HERO: EXPERIENCE WHAT CAN BE
           ============================================================ */}
        <section
          id="top"
          className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden ocean-grid-bg pt-28 pb-12"
        >
          <WaveCanvas />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8 py-12">
            <div className="max-w-4xl">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-sky-400/35 bg-slate-950/70 px-4 py-1.5 font-mono text-xs text-sky-200 backdrop-blur-md mb-8">
                <span className="h-2 w-2 rounded-full bg-cyan-400 motion-beacon" aria-hidden="true" />
                <span>THE FIRST INDEPENDENT BROWSER</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-amber-300">STARTED CHRISTMAS 2025</span>
              </div>

              <h1 className="display-hero font-display font-bold text-white mb-7">
                Experience{' '}
                <span className="serif-accent font-normal text-wave-gradient">
                  what can be.
                </span>
              </h1>

              <p className="max-w-2xl text-lg sm:text-xl text-slate-200 leading-relaxed mb-10">
                They told the world a browser engine belongs only to billion-dollar
                empires. Started around Christmas of 2025, one human architect and a
                small workforce of state-of-the-art LLMs built a browser engine and a
                JavaScript VM largely from scratch for{' '}
                <strong className="text-amber-300 font-semibold">under $10,000</strong>.{' '}
                <Link
                  href="/join"
                  className="font-semibold text-cyan-300 underline decoration-cyan-400/60 underline-offset-4 hover:text-white transition-colors"
                >
                  No Sponsors
                </Link>
                . No corporate overlords. Just will, determination, and a wave built to
                wash away the competition.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#monolith" className="cta-wave text-sm sm:text-base">
                  <span>Read the Story</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a href="#download" className="cta-ghost text-sm sm:text-base">
                  <DownloadArrowIcon className="w-4 h-4 text-sky-300" />
                  <span>Download V1.8.0 DMG</span>
                </a>
              </div>
            </div>
          </div>

          {/* Monumental Proof Ribbon */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-6">
            <dl className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/75 p-4 sm:p-5 backdrop-blur-xl">
              <div className="px-2">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Total Build Cost
                </dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-forge-gradient mt-0.5">
                  &lt; $10,000
                </dd>
              </div>
              <div className="px-2">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Striped Gorilla JS
                </dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                  ~3 Weeks
                </dd>
              </div>
              <div className="px-2">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Test262 Conformance
                </dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-cyan-300 mt-0.5">
                  96.75%+
                </dd>
              </div>
              <div className="px-2">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Rust Codebase
                </dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                  650K+ LoC
                </dd>
              </div>
              <div className="col-span-2 lg:col-span-1 px-2">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Corporate Overlords
                </dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-emerald-300 mt-0.5">
                  Zero
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ============================================================
            CHAPTER I — THE MONOLITH & REFUSING ZERO PRIVACY
           ============================================================ */}
        <section id="monolith" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="scroll-reveal max-w-3xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-sky-300 mb-3">
                Chapter 01 · The Illusion of Choice
              </p>
              <h2 className="display-chapter font-display font-bold text-white mb-6">
                We don’t have to accept{' '}
                <span className="serif-accent font-normal text-rose-300">
                  zero privacy.
                </span>
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                Every time you open the web, you step through a doorway owned by one of
                the largest advertising machines on Earth. Dozens of modern browsers
                promise a fresh coat of paint — yet underneath, they all inherit the same
                corporate engine, the same compromises, and the same silent surrender.
                HiWave exists because we dared to ask:{' '}
                <span className="text-white font-semibold">
                  Can’t we do better than this? Can’t we take back control of our own
                  data?
                </span>
              </p>
              <blockquote className="mt-6 border-l-2 border-cyan-400/70 pl-5 space-y-2">
                <p className="font-display text-lg sm:text-xl font-medium text-slate-200 leading-snug">
                  We don’t have to accept things just because they are a certain way.
                </p>
                <p className="serif-accent text-2xl sm:text-3xl text-wave-gradient leading-snug">
                  <em>
                    With thoughtful determination, we can remake things how they ought to
                    be.
                  </em>
                </p>
              </blockquote>
            </div>

            <div className="scroll-reveal">
              <MonolithVisual />
            </div>
          </div>
        </section>

        {/* ============================================================
            CHAPTER II — THE SUB-$10K ROUND-THE-CLOCK FORGE
           ============================================================ */}
        <section
          id="forge"
          className="relative py-24 sm:py-32 border-t border-slate-800/70 forge-glow-bg"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="scroll-reveal max-w-3xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-300 mb-3">
                Chapter 02 · The New Alchemy
              </p>
              <h2 className="display-chapter font-display font-bold text-white mb-6">
                One man. A small workforce of LLMs.{' '}
                <span className="serif-accent font-normal text-forge-gradient">
                  Around the clock.
                </span>
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                Google spent years, hundreds of engineers, and hundreds of millions of
                dollars to fortify Chrome’s moat — assuming no outsider could ever cross
                it. Begun over <strong className="text-white">Christmas break 2025</strong>{' '}
                — first shared in{' '}
                <a
                  href="https://www.reddit.com/r/Anthropic/comments/1q4xfm0/over_christmas_break_i_wrote_a_fully_functional/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 underline decoration-amber-400/60 underline-offset-4 hover:text-white transition-colors"
                >
                  our original r/Anthropic launch post ↗
                </a>{' '}
                — and just over a year in development, we crossed it for{' '}
                <strong className="text-white">under $10,000</strong>. One human holding
                the architectural compass, paired with a tireless AI workforce coding,
                testing, fuzzing, and diffing through the night across{' '}
                <strong className="text-white">11,976+ commits</strong> and{' '}
                <strong className="text-white">58 Rust crates</strong>.
              </p>
            </div>

            <div className="scroll-reveal">
              <ForgeOrchestra />
            </div>
          </div>
        </section>

        {/* ============================================================
            CHAPTER III — STRIPED GORILLA: BEATING V8 & SPIDERMONKEY IN ~3 WEEKS
           ============================================================ */}
        <section
          id="striped-gorilla"
          className="relative py-24 sm:py-32 border-t border-slate-800/70 ocean-grid-bg"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="scroll-reveal max-w-3xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300 mb-3">
                Chapter 03 · The 21-Day Impossible
              </p>
              <h2 className="display-chapter font-display font-bold text-white mb-6">
                Meet <span className="text-forge-gradient">Striped Gorilla</span> — the
                JS engine that shouldn’t exist yet.
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                Building a browser means building a JavaScript engine — one of the
                hardest software problems on the modern web. In roughly{' '}
                <strong className="text-white">three weeks</strong>, we wrote Striped
                Gorilla in pure Rust: custom value tagging, managed GC heap, hidden
                shapes, bytecode compiler, inline-cached VM, full Intl, and Temporal —
                reaching <strong className="text-cyan-300">96.75%+ Test262</strong>{' '}
                conformance alongside V8 and SpiderMonkey (as a clean-room bytecode VM
                even before JIT) and replacing our legacy runtime completely.
              </p>
            </div>

            <div className="scroll-reveal">
              <StripedGorillaArena />
            </div>
          </div>
        </section>

        {/* ============================================================
            CHAPTER IV — RUSTKIT: STRIKING CLOSE TO THE HEART
           ============================================================ */}
        <section
          id="engine"
          className="relative py-24 sm:py-32 border-t border-slate-800/70"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="scroll-reveal max-w-3xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-sky-300 mb-3">
                Chapter 04 · Striking Close to the Heart
              </p>
              <h2 className="display-chapter font-display font-bold text-white mb-6">
                Not a prototype.{' '}
                <span className="serif-accent font-normal text-wave-gradient">
                  A living independent engine.
                </span>
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                This isn’t a toy HTML viewer from 1998. HiWave V1.8.0 is tested
                continuously against Chrome 148 across roughly 100 real-world sites —
                cutting capture load times up to ~28% with{' '}
                <strong className="text-white">&lt; 0.01%</strong> A/B drift in our
                latest overhaul, running WebAssembly and multiplexed HTTP/2, painting
                directly onto Apple Metal, and shipping in a razor-lean{' '}
                <strong className="text-white">28.08 MiB</strong> bundle. Parity capture
                and live interactive browsing aren’t always the same thing yet, and
                we’re actively hardening video playback and complex live-site edge cases
                — aiming relentlessly for the highest bar.
              </p>
            </div>

            <div className="scroll-reveal">
              <EngineXRay />
            </div>
          </div>
        </section>

        {/* ============================================================
            CHAPTER V — THE MOTIVATION MANIFESTO
           ============================================================ */}
        <section
          id="manifesto"
          className="relative py-28 sm:py-36 border-t border-slate-800/70 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,rgba(14,165,233,0.14),transparent_72%)]"
          />

          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            <div className="scroll-reveal text-center mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-300 mb-4">
                Chapter 05 · Dare to Dream
              </p>
              <h2 className="display-chapter font-display font-bold text-white">
                <Link
                  href="/join"
                  className="underline decoration-amber-400/70 decoration-2 underline-offset-8 hover:text-amber-200 transition-colors"
                >
                  No Sponsors
                </Link>
                . No overlords.{' '}
                <span className="serif-accent font-normal text-wave-gradient">
                  Just will.
                </span>
              </h2>
            </div>

            <div className="scroll-reveal space-y-8 text-center">
              <blockquote className="display-manifesto font-display font-semibold text-slate-100 mx-auto max-w-4xl">
                “We refuse to believe that the price of the open web is surrendering your
                privacy to a monopoly. We can do better. We{' '}
                <span className="serif-accent font-normal text-cyan-300">are</span> doing
                better.”
              </blockquote>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6 text-left">
                <article className="glass-panel rounded-2xl p-6">
                  <p className="font-mono text-xs text-sky-300 mb-2">01 · INDEPENDENCE</p>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    Zero Masters
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    No ad auctions. No venture strings. No backroom search deals. Every
                    line of code answers only to the person holding the keyboard.
                  </p>
                </article>

                <article className="glass-panel rounded-2xl p-6">
                  <p className="font-mono text-xs text-amber-300 mb-2">02 · POSSIBILITY</p>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    Proof of What’s Possible
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    If one builder and a small workforce of AI agents can forge an
                    independent browser and JS VM in just over a year for under $10,000,
                    no fortress in tech is untouchable anymore.
                  </p>
                </article>

                <article className="glass-panel rounded-2xl p-6">
                  <p className="font-mono text-xs text-cyan-300 mb-2">03 · EXCELLENCE</p>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    Wash Away the Competition
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Passion for craft, obsession with speed, and uncompromising privacy.
                    The tide is turning — and HiWave is here to wash the old web clean.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            CHAPTER VI — FINALE: LATEST DMG & GITHUB SOURCE CODE
           ============================================================ */}
        <section
          id="download"
          className="relative py-24 sm:py-32 border-t border-slate-800/80 ocean-grid-bg"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="scroll-reveal glass-panel-wave rounded-[2rem] p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-cyan-400/20 blur-3xl"
              />

              <div className="relative">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/40 bg-slate-950/80 shadow-[0_0_40px_rgba(34,211,238,0.3)]">
                  <HiWaveMark className="w-11 h-11" />
                </div>

                <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300 mb-3">
                  The First Independent Browser · V1.8.0
                </p>

                <h2 className="display-chapter font-display font-bold text-white mb-5">
                  Step into the{' '}
                  <span className="serif-accent font-normal text-wave-gradient">
                    wave.
                  </span>
                </h2>

                <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed mb-10">
                  Download the latest Apple Silicon build running RustKit and Striped
                  Gorilla JS — or inspect every single crate, commit, and Test262 run
                  directly in the open.
                </p>

                {/* Primary Ending Actions: Latest DMG + GitHub Source Code */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                  <a
                    href={LATEST_DMG_URL}
                    className="cta-wave w-full sm:w-auto text-base px-8 py-4"
                  >
                    <AppleLogo className="w-5 h-5" />
                    <span>Download HiWave-1.8.0-arm64.dmg</span>
                    <DownloadArrowIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={GITHUB_SOURCE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-ghost w-full sm:w-auto text-base px-8 py-4"
                  >
                    <GitHubMark className="w-5 h-5 text-white" />
                    <span>Explore Source Code on GitHub</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs text-slate-300 mb-5">
                  <span>macOS Apple Silicon (arm64)</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span>28.08 MiB DMG</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <a
                    href={LATEST_RELEASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white"
                  >
                    V1.8.0 Release Notes
                  </a>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <a
                    href={GITHUB_ORG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white"
                  >
                    github.com/hiwavebrowser
                  </a>
                </div>

                <p className="mx-auto max-w-xl text-xs sm:text-sm text-slate-400 leading-relaxed mb-7">
                  <strong className="text-slate-300">Windows &amp; Linux:</strong>{' '}
                  Windows and Linux builds are lagging slightly behind macOS and haven’t
                  received Striped Gorilla yet, but updates are coming soon.
                </p>

                {/* First-launch unsigned macOS disclosure */}
                <details className="mx-auto max-w-xl rounded-2xl border border-slate-700/80 bg-slate-950/75 text-left">
                  <summary className="cursor-pointer px-5 py-3.5 font-mono text-xs text-slate-200 hover:text-white select-none">
                    First-launch note for unsigned independent macOS builds
                  </summary>
                  <div className="border-t border-slate-800 px-5 py-4 text-xs sm:text-sm text-slate-300 space-y-2.5">
                    <p>
                      Because HiWave is independently built with zero corporate backing,
                      the DMG is ad-hoc signed. After dragging{' '}
                      <code className="font-mono text-sky-200">HiWave.app</code> into
                      Applications, clear macOS quarantine once or click{' '}
                      <strong className="text-white">Open Anyway</strong> in System
                      Settings → Privacy &amp; Security:
                    </p>
                    <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 font-mono text-xs text-cyan-200">
                      <code>xattr -dr com.apple.quarantine /Applications/HiWave.app</code>
                    </pre>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Dignified Footer */}
      <footer className="border-t border-slate-800/70 bg-slate-950/90 py-10">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2.5 text-slate-300">
            <HiWaveMark className="w-5 h-5" />
            <span>HiWave · The First Independent Browser</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/join"
              className="text-amber-300 hover:text-white transition-colors"
            >
              Be a Part of It
            </Link>
            <a
              href={LATEST_DMG_URL}
              className="text-sky-300 hover:text-white transition-colors"
            >
              Latest DMG (V1.8.0)
            </a>
            <a
              href={GITHUB_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors"
            >
              GitHub Source
            </a>
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              All Repositories
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
