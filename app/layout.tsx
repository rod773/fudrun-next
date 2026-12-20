import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://fudrun.vercel.app'),
  title: 'FUD RUN · Klintoshi',
  description:
    'Run through Crypto Twitter with Klintoshi. Dodge the FUD, stack BTC or ETH and survive the market cycle.',
  openGraph: {
    title: 'FUD RUN · Klintoshi',
    description: 'Dodge the FUD. Keep the faith. Play today’s course and post your PnL.',
    url: 'https://fudrun.vercel.app/',
    siteName: 'FUD RUN',
    type: 'website',
    images: [
      { url: '/play.jpg', width: 1200, height: 630, alt: 'Klintoshi in FUD RUN' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/play.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no" />
        <meta name="theme-color" content="#0b0924" />
        <link rel="icon" href="/icon.svg" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/anton.woff2" />
        <link rel="preload" as="image" href="/runner.webp" />
        <link rel="preload" as="image" href="/film/back.webp" />
        <link rel="stylesheet" href="/game.css?v=7" />
      </head>
      <body data-scene="menu">
        {children}
        <noscript>Enable JavaScript to play.</noscript>
      </body>
    </html>
  )
}
