import { Inter, M_PLUS_Rounded_1c } from 'next/font/google'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { profile } from '../content/profile'
import './globals.css'

const bodyFont = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-body'
})
const headingFont = M_PLUS_Rounded_1c({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '700'],
  variable: '--font-heading'
})

export const metadata = {
  title: {
    default: `${profile.name} (${profile.nickname})`,
    template: `%s · ${profile.name}`
  },
  description: profile.headline
}

// Runs before paint so the saved or system theme is applied without a flash.
const applyInitialTheme = `(function () {
  try {
    var theme = localStorage.getItem('theme')
    if (!theme) theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
  } catch (error) {}
})()`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable}`}
      suppressHydrationWarning
    >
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
