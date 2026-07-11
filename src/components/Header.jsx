export default function Header() {
  return (
    <div className="header">
      <div className="brand">
        <div className="brand-icon">🔍</div>
        <div className="brand-text">
          <h1>Visual Product Search</h1>
          <p>AI-powered image similarity · POC</p>
        </div>
      </div>
      <div className="badge">CLIP + Qdrant</div>
    </div>
  )
}
