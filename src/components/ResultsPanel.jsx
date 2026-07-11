import ProductCard from './ProductCard.jsx'
import SkeletonGrid from './SkeletonGrid.jsx'

export default function ResultsPanel({ results, searching, error, latencyMs }) {
  const hasResults = results !== null && results.length > 0
  const noMatches = results !== null && results.length === 0

  return (
    <div className="panel">
      <div className="results-header">
        <div className="panel-title" style={{ margin: 0 }}>
          Similar Products
        </div>
        {results !== null && !searching && (
          <div className="latency">
            {results.length} results · {latencyMs} ms
          </div>
        )}
      </div>

      {error && <div className="error">⚠️ {error}</div>}

      {searching && <SkeletonGrid count={5} />}

      {!searching && hasResults && (
        <div className="results-grid">
          {results.map((item, idx) => (
            <ProductCard item={item} rank={idx + 1} key={item.url ?? idx} />
          ))}
        </div>
      )}

      {!searching && noMatches && (
        <div className="empty-state">
          <div className="empty-icon">😕</div>
          <div className="empty-title">No matches found</div>
          <div className="empty-desc">Try a different image.</div>
        </div>
      )}

      {!searching && results === null && (
        <div className="empty-state">
          <div className="empty-icon">🖼️</div>
          <div className="empty-title">No search yet</div>
          <div className="empty-desc">
            Upload an image on the left to find visually similar products.
          </div>
        </div>
      )}
    </div>
  )
}
