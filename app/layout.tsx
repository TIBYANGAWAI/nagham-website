import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'NAGHAM AL BULBUL WEB DESIGN LLC - Premium Web Design & Development Dubai',
  description:
    'Transform your digital vision into reality. Professional web design, website development, eCommerce solutions, and digital experiences for businesses in Dubai, UAE.',

  metadataBase: new URL('https://naghamalbulbul.com'),

  icons: {
    icon: [
      { url: '/favicon.ico' },
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: '/apple-touch-icon.png',
  },

  openGraph: {
    title: 'NAGHAM AL BULBUL WEB DESIGN LLC',
    description:
      'Professional Web Design & Development Services in Dubai, UAE.',
    url: 'https://naghamalbulbul.com',
    siteName: 'Nagham Al Bulbul Web Design LLC',
    locale: 'en_US',
    type: 'website',
  },

  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}