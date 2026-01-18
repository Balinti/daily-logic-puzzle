import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toast'
import { PostHogProvider } from '@/lib/analytics/posthog-client'
import { WebVitalsReporter } from '@/lib/analytics/web-vitals'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: 'Pattern League - Visual Memory Skill Game',
  description: 'Challenge your visual memory skills with daily puzzles, compete in leagues, and climb the leaderboards. A competitive skill game for pattern recognition.',
  keywords: ['memory game', 'pattern recognition', 'skill game', 'daily challenge', 'leaderboards'],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Pattern League',
  },
  openGraph: {
    title: 'Pattern League - Visual Memory Skill Game',
    description: 'Challenge your visual memory skills with daily puzzles and compete in leagues.',
    type: 'website',
    siteName: 'Pattern League',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pattern League - Visual Memory Skill Game',
    description: 'Challenge your visual memory skills with daily puzzles and compete in leagues.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.svg" />
      </head>
      <body className={inter.className}>
        <PostHogProvider>
          <WebVitalsReporter />
          {children}
          <Toaster />
        </PostHogProvider>
      </body>
    </html>
  )
}
