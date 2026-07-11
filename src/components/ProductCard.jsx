export default function ProductCard({ item, rank }) {
  const pct = (item.score * 100).toFixed(1)

  return (
    <div className="card" onClick={() => window.open(item.url, '_blank')}>
      <div className="card-rank">{rank}</div>
      <div className="card-img-wrap">
        <img
          src={item.url}
          alt={item.productName}
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      </div>
      <div className="card-body">
        {item.category && <div className="card-category">{item.category}</div>}
        <div className="card-title">{item.productName || 'Unnamed'}</div>
        <div className="score-wrap">
          <div className="score-label">
            <span>Similarity</span>
            <span className="score-value">{pct}%</span>
          </div>
          <div className="score-bar">
            <div className="score-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
