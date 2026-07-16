import ProductCard from './ProductCard.jsx'
import SkeletonGrid from './SkeletonGrid.jsx'

export default function ResultsPanel({
  results,
  searching,
  paging,
  error,
  latencyMs,
  pageInfo,
  onPageChange,
  lastSearchedText,
  lastMode,
}) {
  const hasResults = results !== null && results.length > 0
  const noMatches = results !== null && results.length === 0
  const showPagination = pageInfo && pageInfo.totalPages > 1

  let modeLabel = ''
  if (lastMode === 'image+text') modeLabel = `Image + "${lastSearchedText}"`
  else if (lastMode === 'image') modeLabel = 'Image only'
  else if (lastMode === 'text') modeLabel = `"${lastSearchedText}"`

  return (
    <div className="panel">
      <div className="results-header">
        <div className="panel-title">Similar Products</div>

        {pageInfo && !searching && (
          <div className="latency">
            {pageInfo.totalResults} results · Page {pageInfo.page + 1} /{' '}
            {pageInfo.totalPages} · {latencyMs} ms
          </div>
        )}
      </div>

      {modeLabel && !searching && (
        <div className="search-context">
          🔎 Searching for: <b>{modeLabel}</b>
        </div>
      )}

      {error && <div className="error">⚠️ {error}</div>}

      {searching && <SkeletonGrid />}

      {!searching && hasResults && (
        <>
          {paging && <div className="paging-overlay">Loading page…</div>}

          <div className="results-grid">
            {results.map((item, idx) => (
              <ProductCard
                key={`${item.id}-${idx}`}
                item={item}
                rank={pageInfo.page * pageInfo.size + idx + 1}
              />
            ))}
          </div>

          {showPagination && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => onPageChange(pageInfo.page - 1)}
                disabled={!pageInfo.hasPrevious || paging}
              >
                ← Previous
              </button>

              <span className="pagination-info">
                Page <strong>{pageInfo.page + 1}</strong> of{' '}
                <strong>{pageInfo.totalPages}</strong>
              </span>

              <button
                className="pagination-btn"
                onClick={() => onPageChange(pageInfo.page + 1)}
                disabled={!pageInfo.hasNext || paging}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {!searching && noMatches && (
        <div className="empty-state">
          <div className="empty-icon">😕</div>
          <div className="empty-title">No matches found</div>
          <div className="empty-desc">Try adjusting your text or image.</div>
        </div>
      )}

      {!searching && results === null && (
        <div className="empty-state">
          <div className="empty-icon">🖼️</div>
          <div className="empty-title">No search yet</div>
          <div className="empty-desc">
            Upload an image, type text, or both — then hit search.
          </div>
        </div>
      )}
    </div>
  )
}