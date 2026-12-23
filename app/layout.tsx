import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'
import AnimatedBackground from '@/components/animated-bg'
import { portfolioContent } from '@/lib/portfolio-content'

const bodyFont = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono-face',
  display: 'swap',
})

export const metadata: Metadata = {
  title: portfolioContent.metadata.title,
  description: portfolioContent.metadata.description,
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#1a1b26' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${bodyFont.variable} ${monoFont.variable}`}>
      <body className="antialiased text-foreground overflow-x-hidden font-sans">
        <AnimatedBackground />
        <div className="relative z-0">
          {children}
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
