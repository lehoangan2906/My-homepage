export default function Timeline({ entries }) {
  return (
    <ol className="timeline">
      {entries.map(entry => (
        <li key={`${entry.year} ${entry.text}`} className="timeline-entry">
          <span className="timeline-year">{entry.year}</span>
          <span>
            {entry.href ? (
              <a href={entry.href} target="_blank" rel="noreferrer">
                {entry.text}
              </a>
            ) : (
              entry.text
            )}
          </span>
        </li>
      ))}
    </ol>
  )
}
