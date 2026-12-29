import type { Metadata, Viewport } from 'next'
import {
  Space_Grotesk,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
  weight: ['400'],
  style: ['normal', 'italic'],
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'HiWave — The First Independent Browser',
  description:
    'Experience what can be. A browser engine and JavaScript VM built largely from scratch in Rust — one human, a small workforce of state-of-the-art LLMs, under $10,000, and Striped Gorilla forged in 3 weeks.',
  keywords: [
    'HiWave',
    'independent browser',
    'RustKit',
    'Striped Gorilla',
    'JavaScript engine',
    'Rust browser',
    'privacy',
    'open source',
  ],
  authors: [{ name: 'HiWave' }],
  openGraph: {
    title: 'HiWave — The First Independent Browser',
    description:
      'One human. A small workforce of state-of-the-art LLMs. Under $10,000. Striped Gorilla JS forged in ~3 weeks. Experience what can be.',
    url: 'https://hiwavebrowser.com',
    siteName: 'HiWave Browser',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HiWave — The First Independent Browser',
    description:
      'Built largely from scratch in Rust for under $10,000. No Sponsors. Zero overlords. HiWave is going to wash away the competition.',
  },
}

export const viewport: Viewport = {
  themeColor: '#020611',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--bg-abyss)] text-[var(--text-primary)] selection:bg-sky-400/30 selection:text-white">
        {children}
      </body>
    </html>
  )
}
