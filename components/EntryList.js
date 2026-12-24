export default function EntryList({ entries }) {
  return (
    <ul className="entry-list">
      {entries.map(entry => (
        <li key={`${entry.period} ${entry.role}`} className="entry">
          <span className="entry-period">{entry.period}</span>
          <div>
            <strong>{entry.role}</strong>, <Organization entry={entry} />
            {entry.detail && <p className="muted">{entry.detail}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

function Organization({ entry }) {
  if (!entry.href) return entry.organization
  return (
    <a href={entry.href} target="_blank" rel="noreferrer">
      {entry.organization}
    </a>
  )
}
