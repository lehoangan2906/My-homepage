import { Inter } from 'next/font/google'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { profile } from '../content/profile'
import './globals.css'

const bodyFont = Inter({ subsets: ['latin'], variable: '--font-body' })

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.name, template: `%s · ${profile.name}` },
  description: profile.description,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: profile.name,
    title: profile.name,
    description: profile.description,
    images: [profile.previewImage]
  },
  twitter: { card: 'summary_large_image' }
}

// Runs before paint so the saved or system theme is applied without a flash.
const applyInitialTheme = `(function () {
  try {
    var theme = localStorage.getItem('theme')
    if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
  } catch (error) {}
})()`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={bodyFont.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyInitialTheme }} />
      </head>
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
