import type { Metadata } from 'next'
import './globals.css'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

const siteUrl = 'https://amiyamaharana.dev'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Amiya Ranjan Maharana — Software Development Engineer',
    template: '%s | Amiya Maharana',
  },
  description:
    'Software Development Engineer with 10 years of experience building distributed systems, cloud-native services, and data pipelines, now building AI agents and analytics workflows at Demandbase.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
