import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import { profile } from '../content/profile'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="navbar-name">
          {profile.name}
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  )
}
