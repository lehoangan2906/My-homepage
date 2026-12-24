export default function EarlierProjectCard({ project }) {
  const content = (
    <>
      {project.image && (
        <img className="card-image" src={project.image} alt="" loading="lazy" />
      )}
      <h3 className="card-title">{project.title}</h3>
      <p className="card-text">{project.text}</p>
    </>
  )

  if (!project.href) return <div className="card">{content}</div>
  return (
    <a className="card" href={project.href} target="_blank" rel="noreferrer">
      {content}
    </a>
  )
}
