import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="not-found">
      <h1 className="page-title">Not found</h1>
      <p className="paragraph">This page doesn't exist.</p>
      <Link href="/">Back to the homepage</Link>
    </div>
  )
}
