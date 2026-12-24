import Link from 'next/link'
import Section from '../../../components/Section'
import {
  featuredProjects,
  findFeaturedProject
} from '../../../content/projects'

export const dynamicParams = false

export function generateStaticParams() {
  return featuredProjects.map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = findFeaturedProject(slug)
  return { title: project.title, description: project.summary }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = findFeaturedProject(slug)

  return (
    <article>
      <p className="breadcrumb fade-in">
        <Link href="/projects">Projects</Link> <span aria-hidden="true">›</span>{' '}
        {project.period}
      </p>
      <h1 className="page-title fade-in">{project.title}</h1>
      <p className="lead fade-in">{project.summary}</p>
      <TagList tags={project.tags} />

      {project.sections.map((section, index) => (
        <Section
          key={section.heading}
          title={section.heading}
          delay={0.05 * (index + 1)}
        >
          <ul className="bullet-list">
            {section.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ))}

      {project.teamNote && <p className="team-note">{project.teamNote}</p>}
      {project.references && <References references={project.references} />}
    </article>
  )
}

function TagList({ tags }) {
  return (
    <ul className="tags fade-in">
      {tags.map(tag => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  )
}

function References({ references }) {
  return (
    <Section title="Related public work" delay={0.4}>
      <ul className="bullet-list">
        {references.map(reference => (
          <li key={reference.href}>
            <a href={reference.href} target="_blank" rel="noreferrer">
              {reference.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
