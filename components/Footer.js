import { profile } from '../content/profile'

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  )
}
