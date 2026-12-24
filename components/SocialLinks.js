import {
  IoLogoGithub,
  IoLogoLinkedin,
  IoMail,
  IoDocumentText,
  IoSchool
} from 'react-icons/io5'

const icons = {
  github: IoLogoGithub,
  linkedin: IoLogoLinkedin,
  email: IoMail,
  cv: IoDocumentText,
  scholar: IoSchool
}

export default function SocialLinks({ links }) {
  return (
    <ul className="social-links">
      {links.map(link => {
        const Icon = icons[link.icon]
        return (
          <li key={link.href}>
            <a
              className="social-link"
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              <Icon aria-hidden="true" />
              {link.handle ?? link.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
