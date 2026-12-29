import type { Metadata } from 'next'
import Link from 'next/link'
import { HiWaveMark } from '@/components/story/HiWaveMark'
import { ScrollProgressFallback } from '@/components/story/WaveCanvas'

const KOFI_URL = 'https://ko-fi.com/hiwavebrowser'
const GITHUB_REPO_URL = 'https://github.com/hiwavebrowser/hiwave-macos'
const REPORT_SITE_URL =
  'https://github.com/hiwavebrowser/hiwave-macos/issues/new?labels=bug&title=Site+compatibility+report%3A+'
const REQUEST_CONTRIB_URL =
  'https://github.com/hiwavebrowser/hiwave-macos/issues/new?labels=enhancement&title=Contributor+request%3A+'
const LATEST_DMG_URL =
  'https://github.com/hiwavebrowser/hiwave-macos/releases/download/V1.8.0/HiWave-1.8.0-arm64.dmg'

export const metadata: Metadata = {
  title: 'How You Can Be a Part of It — HiWave Browser',
  description:
    'No sponsors, no overlords — built by the people who believe the open web deserves better. Support HiWave on Ko-fi for in-browser attribution, test live sites, or join the codebase.',
}

export default function JoinPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-abyss)] text-[var(--text-primary)]">
      <a href="#join-main" className="skip-link">
        Skip to ways to participate
      </a>

      <ScrollProgressFallback />

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-white no-underline group"
          >
            <HiWaveMark className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-lg font-bold tracking-tight">
              HiWave
            </span>
          </Link>

          <nav
            aria-label="Join page navigation"
            className="flex items-center gap-5 sm:gap-7 text-sm"
          >
            <Link
              href="/"
              className="text-slate-300 hover:text-white transition-colors"
            >
              ← Back to the Story
            </Link>
            <a
              href={LATEST_DMG_URL}
              className="inline-flex items-center rounded-full bg-sky-400 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300"
            >
              Get V1.8.0 DMG
            </a>
          </nav>
        </div>
      </header>

      <main id="join-main" tabIndex={-1} className="pt-28 pb-24">
        {/* Hero */}
        <section className="relative overflow-hidden ocean-grid-bg py-16 sm:py-24 border-b border-slate-800/70">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-slate-950/75 px-4 py-1.5 font-mono text-xs text-amber-200 mb-7">
              <span
                className="h-2 w-2 rounded-full bg-amber-300 motion-beacon"
                aria-hidden="true"
              />
              <span>NO SPONSORS · NO OVERLORDS · OPEN TO BUILDERS</span>
            </div>

            <h1 className="display-chapter font-display font-bold text-white mb-6 max-w-4xl">
              How you can be{' '}
              <span className="serif-accent font-normal text-wave-gradient">
                a part of it.
              </span>
            </h1>

            <p className="max-w-2xl text-lg sm:text-xl text-slate-300 leading-relaxed">
              HiWave has no corporate backers and answers to no ad network. That
              independence is our superpower — and it means the people who test
              the web, report broken pages, write fixes, and fuel development
              literally shape the future of the first independent browser.
            </p>
          </div>
        </section>

        {/* Three Ways to Join */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-8">
            {/* 1. Support via Ko-fi + In-Browser Attribution */}
            <article
              id="support"
              className="glass-panel-forge rounded-3xl p-7 sm:p-10 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl"
              />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-300 mb-2">
                    01 · Fuel Independence
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                    Back HiWave on Ko-fi &amp; Claim Your Place Inside the Browser
                  </h2>
                  <p className="text-slate-200 leading-relaxed mb-4">
                    HiWave is free, open source, and built without sponsors or
                    strings attached. Donations go straight toward keeping the
                    build hardware humming, funding LLM subscriptions, and
                    keeping development completely independent.
                  </p>
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-amber-400/35 bg-slate-950/70 p-4 sm:p-5">
                      <p className="font-mono text-xs uppercase tracking-wider text-amber-300 mb-1">
                        Built-In Supporter Attribution
                      </p>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        Every supporter who donates on Ko-fi will receive{' '}
                        <strong className="text-white">
                          permanent attribution on a special dedicated credits page
                          inside the HiWave browser itself
                        </strong>{' '}
                        — honoring the early believers who helped prove an
                        independent browser could rise without corporate masters.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-cyan-400/30 bg-cyan-950/25 p-4 sm:p-5">
                      <p className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-1">
                        First Believer · Round 1 Supporter
                      </p>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        A special thank you to{' '}
                        <strong className="text-white">Grant</strong> — our very
                        first Ko-fi supporter from the Round 1 release. Early
                        believers like Grant are why independent software keeps
                        moving forward, and his name leads our in-browser credits.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <a
                    href={KOFI_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-wave w-full text-center text-base px-6 py-4"
                  >
                    <span>Support on Ko-fi</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <p className="text-center font-mono text-xs text-slate-300">
                    ko-fi.com/hiwavebrowser
                  </p>
                </div>
              </div>
            </article>

            {/* 2. Test the Web & Submit Broken Sites */}
            <article
              id="test"
              className="glass-panel-wave rounded-3xl p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 mb-2">
                    02 · Test the Open Web
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                    We Need Testers — Help Us Beyond Our First ~100 Sites
                  </h2>
                  <p className="text-slate-200 leading-relaxed mb-4">
                    Our current V1.8.0 release was tested against{' '}
                    <strong className="text-white">
                      around 100 major real-world sites
                    </strong>{' '}
                    in automated parity captures and live runs. Because headless
                    capture and live interactive browsing aren’t always identical
                    — and the open web has millions of daily tools, forums,
                    dashboards, and web apps — there’s still plenty of real-world
                    surface to harden.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Download the latest DMG, browse normally, and submit any
                    page that doesn’t load, renders off, or breaks interactivity.
                    Every single report becomes a concrete regression target for
                    RustKit and Striped Gorilla.
                  </p>

                  <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-5">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-sky-300 mb-3">
                      What Makes a Great Site Report
                    </h3>
                    <ul
                      role="list"
                      className="space-y-2 text-sm text-slate-300"
                    >
                      <li>
                        <strong className="text-white">1. Page URL:</strong> The
                        exact address that didn’t load or render right.
                      </li>
                      <li>
                        <strong className="text-white">
                          2. What broke:
                        </strong>{' '}
                        Blank area, layout shift, missing media, login/script
                        failure, or visual mismatch.
                      </li>
                      <li>
                        <strong className="text-white">
                          3. Screenshot (optional):
                        </strong>{' '}
                        A quick capture alongside your HiWave version (e.g.
                        V1.8.0).
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <a
                    href={REPORT_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-wave w-full text-center text-sm sm:text-base px-6 py-4"
                  >
                    <span>Submit a Broken Site</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={LATEST_DMG_URL}
                    className="cta-ghost w-full text-center text-sm px-6 py-3.5"
                  >
                    <span>Download V1.8.0 to Test</span>
                  </a>
                </div>
              </div>
            </article>

            {/* 3. Contribute Code & Site Fixes */}
            <article
              id="contribute"
              className="glass-panel rounded-3xl p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300 mb-2">
                    03 · Join the Codebase
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                    Help Fix Sites &amp; Hack on RustKit or Striped Gorilla
                  </h2>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Want to get your hands dirty fixing a site you care about,
                    improving CSS/DOM parity, or pushing Striped Gorilla even
                    further? You don’t need decades of browser-engine experience
                    — just curiosity, care for craft, and a willingness to jump
                    in.
                  </p>

                  <ol className="space-y-3 text-sm sm:text-base text-slate-300">
                    <li className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                      <span className="font-mono text-xs text-emerald-300 block mb-1">
                        STEP 01 · RAISE YOUR HAND
                      </span>
                      Open a short contributor request on GitHub Issues (or
                      comment on an existing broken-site issue) letting us know
                      which site, engine layer, or bug you’d like to help fix.
                    </li>
                    <li className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                      <span className="font-mono text-xs text-emerald-300 block mb-1">
                        STEP 02 · FORK &amp; REPRODUCE LOCALLY
                      </span>
                      Fork{' '}
                      <code className="font-mono text-sky-200">
                        hiwavebrowser/hiwave-macos
                      </code>
                      , build with Cargo, and isolate the failing page, CSS
                      rule, or JS call using our built-in parity tools.
                    </li>
                    <li className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                      <span className="font-mono text-xs text-emerald-300 block mb-1">
                        STEP 03 · OPEN A PULL REQUEST
                      </span>
                      Submit your fix with a small test case so the site stays
                      fixed forever. We’ll review it quickly and help you get it
                      across the finish line.
                    </li>
                  </ol>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <a
                    href={REQUEST_CONTRIB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-ghost w-full text-center text-sm sm:text-base px-6 py-4 border-emerald-400/45 hover:border-emerald-300"
                  >
                    <span>Request to Help on GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-ghost w-full text-center text-sm px-6 py-3.5"
                  >
                    <span>Browse the Codebase</span>
                  </a>
                  <a
                    href="mailto:support@hiwavebrowser.com?subject=Helping%20with%20HiWave"
                    className="text-center font-mono text-xs text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white pt-1"
                  >
                    Or email support@hiwavebrowser.com
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 bg-slate-950/90 py-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 text-xs font-mono text-slate-400">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
          >
            <HiWaveMark className="w-5 h-5" />
            <span>HiWave · The First Independent Browser</span>
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={KOFI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-white transition-colors"
            >
              Ko-fi
            </a>
            <a
              href={LATEST_DMG_URL}
              className="text-sky-300 hover:text-white transition-colors"
            >
              Latest DMG (V1.8.0)
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors"
            >
              GitHub Source
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
