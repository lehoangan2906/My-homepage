export default function PipelineFigure({ figure }) {
  return (
    <figure className="pipeline">
      <ol className="pipeline-steps">
        {figure.steps.map(step => (
          <li key={step.label} className="pipeline-step">
            <strong>{step.label}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption className="muted">{figure.caption}</figcaption>
    </figure>
  )
}
