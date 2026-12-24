import Link from 'next/link'

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card project-card">
      <span className="card-period">{project.period}</span>
      <h3 className="card-title">{project.title}</h3>
      <p className="card-text">{project.summary}</p>
      <ul className="tags">
        {project.tags.map(tag => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  )
}
