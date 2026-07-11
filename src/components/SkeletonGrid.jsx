export default function SkeletonGrid({ count = 5 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-box skeleton-img" />
          <div className="skeleton-box skeleton-line" />
          <div className="skeleton-box skeleton-line short" />
        </div>
      ))}
    </div>
  )
}
