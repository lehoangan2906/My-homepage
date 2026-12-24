import Section from '../../components/Section'
import ProjectCard from '../../components/ProjectCard'
import EarlierProjectCard from '../../components/EarlierProjectCard'
import {
  featuredProjects,
  otherWork,
  earlierProjects
} from '../../content/projects'

export const metadata = { title: 'Projects' }

export default function ProjectsPage() {
  return (
    <>
      <h1 className="page-title fade-in">Projects</h1>

      <Section title="Robot learning (2026)" delay={0.1}>
        <div className="card-grid">
          {featuredProjects.map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section title="Other work" delay={0.15}>
        <ul className="bullet-list">
          {otherWork.map(work => (
            <li key={work.title}>
              <a href={work.href} target="_blank" rel="noreferrer">
                {work.title}
              </a>
              : {work.text}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Earlier projects (2022 – 2024)" delay={0.2}>
        <div className="card-grid">
          {earlierProjects.map(project => (
            <EarlierProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Section>
    </>
  )
}
