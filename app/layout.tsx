import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

export const metadata: Metadata = {
  title: 'Iran Internet Blackout Tracker | ردیاب قطعی اینترنت ایران',
  description: 'Live tracker of Iran internet shutdown — economic damage, duration, and historical data. ردیاب زنده قطعی اینترنت ایران.',
  openGraph: {
    title: 'Iran Internet Blackout Tracker',
    description: 'Live tracker of Iran internet shutdown — economic damage, duration, and historical data.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
