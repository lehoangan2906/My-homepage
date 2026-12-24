import Link from 'next/link'
import Section from '../components/Section'
import Timeline from '../components/Timeline'
import ProjectCard from '../components/ProjectCard'
import SocialLinks from '../components/SocialLinks'
import { profile } from '../content/profile'
import { featuredProjects } from '../content/projects'

export default function HomePage() {
  return (
    <>
      <p className="greeting fade-in">{profile.greeting}</p>

      <header className="hero fade-in">
        <div>
          <h1 className="page-title">
            {profile.name}{' '}
            <span className="nickname">({profile.nickname})</span>
          </h1>
          <p className="headline">{profile.headline}</p>
        </div>
        <img className="profile-photo" src={profile.photo} alt={profile.name} />
      </header>

      <Section title="About" delay={0.1}>
        {profile.about.map(paragraph => (
          <p key={paragraph} className="paragraph">
            {paragraph}
          </p>
        ))}
      </Section>

      <Section title="Research interests" delay={0.15}>
        <ul className="bullet-list">
          {profile.interests.map(interest => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </Section>

      <Section title="Recent projects" delay={0.2}>
        <div className="card-grid">
          {featuredProjects.slice(0, 4).map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <p className="more-link">
          <Link href="/projects">All projects →</Link>
        </p>
      </Section>

      <Section title="Bio" delay={0.25}>
        <Timeline entries={profile.timeline} />
      </Section>

      <Section title="Outside the lab" delay={0.3}>
        <p className="paragraph">{profile.hobbies}</p>
      </Section>

      <Section title="Find me online" delay={0.3}>
        <SocialLinks links={profile.links} />
      </Section>
    </>
  )
}
