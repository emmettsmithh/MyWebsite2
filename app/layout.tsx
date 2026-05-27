import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const figtree = Figtree({ 
  subsets: ["latin"],
  variable: '--font-figtree'
});

export const metadata: Metadata = {
  title: 'Emmett Smith Auto Detailing | Putney, VT',
  description: 'Professional mobile auto detailing serving Putney, Vermont and nearby communities. 2+ years experience, 80+ satisfied customers. Full interior and exterior detailing at your location.',
  keywords: 'auto detailing, car detailing, Putney Vermont, mobile detailing, car wash, interior detail, exterior detail',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white">
      <body className={`${figtree.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
