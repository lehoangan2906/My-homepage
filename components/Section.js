export default function Section({ title, delay = 0, children }) {
  return (
    <section
      className="section fade-in"
      style={{ animationDelay: `${delay}s` }}
    >
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  )
}
