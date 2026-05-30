// Naformátuje datum do české podoby, např. "27. května 2026".
function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('cs-CZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function NewsCard({ item }) {
  const { title, summary, source, url, category, date } = item

  return (
    <a
      className="news-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {category && <span className="news-badge">{category}</span>}
      <h2 className="news-title">{title}</h2>
      {summary && <p className="news-summary">{summary}</p>}
      <div className="news-meta">
        <span className="news-source">{source}</span>
        <span className="news-date">{formatDate(date)}</span>
      </div>
    </a>
  )
}
