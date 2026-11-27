import type { Metadata, Viewport } from 'next'
import { Sofia_Sans_Condensed } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { asset } from '@/lib/asset'
import './globals.css'

// One typeface for the whole site: Sofia Sans Condensed, from the headline.
const _sofia = Sofia_Sans_Condensed({ weight: 'variable', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-sofia', display: 'swap' })
// Sofia has no Chinese letters, so the Chinese text on the For Mom page is set
// in brush calligraphy, subset to only the characters the site uses. Re-run
// `node scripts/subset-brush-font.mjs` after adding new Chinese text.
const _maShanZheng = localFont({
  src: './fonts/ma-shan-zheng-subset.woff2',
  variable: '--font-ma-shan-zheng',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: "Cycle's Studios",
  description:
    "Cycle's Studios is a one-person game studio run by Bogdan (Cycle01): atmospheric horror for PC and mobile, built in Unreal Engine 5. Now building Secrets of Sundown 2.",
  icons: {
    icon: [
      { url: asset('/favicon-32.png'), type: 'image/png', sizes: '32x32' },
      { url: asset('/favicon-192.png'), type: 'image/png', sizes: '192x192' },
    ],
    apple: asset('/apple-touch-icon.png'),
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3efe6' },
    { media: '(prefers-color-scheme: dark)', color: '#1b1a18' },
  ],
}

/* Runs before the first paint: marks that JS is on, arms the animations only
   when the visitor hasn't asked for less motion, and picks light or dark paper
   (their own choice if they made one, else their device's setting) so the page
   never flashes the wrong one. */
const BOOT =
  "var d=document.documentElement;d.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches)d.dataset.motion='on'}catch(e){}" +
  "var t;try{t=localStorage.getItem('sf-theme')}catch(e){}if(t!=='dark'&&t!=='light'){try{t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){t='light'}}d.dataset.theme=t"

// Vercel Analytics only on a real Vercel deployment: not in local dev (where ad
// blockers block its debug script and log an error) and not on GitHub Pages.
const withAnalytics = process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_BASE_PATH

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      {/* Browser extensions often add attributes to <body>; don't treat that as a mismatch. */}
      <body className={`${_sofia.variable} ${_maShanZheng.variable} antialiased`} suppressHydrationWarning>
        {children}
        {withAnalytics ? <Analytics /> : null}
      </body>
    </html>
  )
}
