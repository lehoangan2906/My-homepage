import Link from 'next/link'
import Section from '../../../components/Section'
import PipelineFigure from '../../../components/PipelineFigure'
import {
  featuredProjects,
  findFeaturedProject
} from '../../../content/projects'
import { profile } from '../../../content/profile'

export const dynamicParams = false

export function generateStaticParams() {
  return featuredProjects.map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = findFeaturedProject(slug)
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${slug}`,
      siteName: profile.name,
      images: [profile.previewImage]
    }
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = findFeaturedProject(slug)

  return (
    <article>
      <p className="back-link">
        <Link href="/#projects">← All projects</Link>
      </p>
      <h1 className="page-title">{project.title}</h1>
      <p className="muted">{project.period}</p>
      <p className="lead">{project.summary}</p>
      <p className="role">
        <strong>My role.</strong> {project.role}
      </p>
      <PipelineFigure figure={project.figure} />
      {project.video && (
        <figure className="project-video">
          <video
            src={project.video.src}
            controls
            muted
            playsInline
            preload="metadata"
          />
          {project.video.caption && (
            <figcaption className="muted">{project.video.caption}</figcaption>
          )}
        </figure>
      )}

      {project.sections.map(section => (
        <Section key={section.heading} title={section.heading}>
          <ul className="bullet-list">
            {section.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ))}

      {project.references && <References references={project.references} />}
    </article>
  )
}

function References({ references }) {
  return (
    <Section title="Related work">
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
