import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'

const roboto = Roboto({ weight: ['400', '500'], subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bokningssystem',
  description: 'Boka mötesrum enkelt och snabbt',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv">
      <body className={`min-h-screen antialiased ${roboto.className}`}>{children}</body>
    </html>
  )
}
