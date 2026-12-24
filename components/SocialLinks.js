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
        const newTab = link.href.startsWith('http')
          ? { target: '_blank', rel: 'noreferrer' }
          : {}
        return (
          <li key={link.href}>
            <a href={link.href} {...newTab}>
              <Icon aria-hidden="true" />
              {link.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
