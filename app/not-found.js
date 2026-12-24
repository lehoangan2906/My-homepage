import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1 className="page-title">Page not found</h1>
      <Link href="/">Back to the homepage</Link>
    </>
  )
}
