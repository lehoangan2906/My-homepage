'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const pages = [
  { href: '/', label: 'About' },
  { href: '/projects', label: 'Projects' }
]

function isActive(pathname, href) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export default function NavLinks() {
  const pathname = usePathname()
  return (
    <ul className="nav-links">
      {pages.map(page => (
        <li key={page.href}>
          <Link
            href={page.href}
            className={
              isActive(pathname, page.href) ? 'nav-link active' : 'nav-link'
            }
          >
            {page.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
