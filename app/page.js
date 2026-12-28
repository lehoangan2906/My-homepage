import Link from 'next/link'
import Section from '../components/Section'
import EntryList from '../components/EntryList'
import SocialLinks from '../components/SocialLinks'
import { profile } from '../content/profile'
import { featuredProjects } from '../content/projects'

export default function HomePage() {
  return (
    <>
      <header className="profile-header">
        <img className="profile-photo" src={profile.photo} alt={profile.name} />
        <div>
          <h1 className="profile-name">{profile.name}</h1>
          <p className="profile-title">
            {profile.title} · {profile.location}
          </p>
          <SocialLinks links={profile.links} />
        </div>
      </header>

      <Section title="About">
        {profile.summary.map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Section>

      <Section title="Research interests">
        <ul className="bullet-list">
          {profile.interests.map(interest => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </Section>

      {profile.openQuestions && (
        <Section title="Open questions I want to study">
          <ul className="bullet-list">
            {profile.openQuestions.map(question => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </Section>
      )}

      {profile.publications && (
        <Section title="Publications" id="publications">
          <ul className="publication-list">
            {profile.publications.map(pub => (
              <li key={pub.title}>
                <p className="publication-title">{pub.title}</p>
                <p className="muted">
                  {pub.authors.map((author, i) => (
                    <span key={author.name}>
                      {author.me ? <strong>{author.name}</strong> : author.name}
                      {author.equal ? '*' : ''}
                      {i < pub.authors.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
                <p className="muted">
                  <em>{pub.venue}</em>
                  {pub.note ? ` · ${pub.note}` : ''}
                  {pub.links?.map(link => (
                    <span key={link.href}>
                      {' · '}
                      <a href={link.href}>{link.label}</a>
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Projects" id="projects">
        <ul className="project-list">
          {featuredProjects.map(project => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="project-title"
              >
                {project.title}
              </Link>
              <span className="muted"> · {project.period}</span>
              <p className="muted">{project.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Experience">
        <EntryList entries={profile.experience} />
      </Section>

      <Section title="Education">
        <EntryList entries={profile.education} />
      </Section>
    </>
  )
}
