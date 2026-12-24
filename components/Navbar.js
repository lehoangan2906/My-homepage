import Link from 'next/link'
import NavLinks from './NavLinks'
import ThemeToggle from './ThemeToggle'
import { profile } from '../content/profile'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="logo">
          <span className="logo-mark" aria-hidden="true" />
          {profile.nickname} · {profile.name}
        </Link>
        <div className="navbar-actions">
          <NavLinks />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
