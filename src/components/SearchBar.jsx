import { useEffect, useRef, useState } from 'react'
import ImageSearchPopover from './ImageSearchPopover.jsx'

export default function SearchBar({
  imageSource,
  onFileSelected,
  onUrlSelected,
  onReset,
  onSearch,
  onError,
  searching,
}) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const barRef = useRef(null)

  // Close the popover if you click anywhere outside the search bar.
  useEffect(() => {
    function handleClickOutside(e) {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setPopoverOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const hasImage = imageSource !== null
  const label = hasImage
    ? imageSource.type === 'file'
      ? imageSource.file.name
      : imageSource.url
    : ''

  return (
    <div className="search-wrap" ref={barRef}>
      <div className="search-bar">
        {hasImage && (
          <img className="search-bar-thumb" src={imageSource.previewUrl} alt="" />
        )}

        <input
          className="search-bar-input"
          type="text"
          readOnly
          placeholder="Search by image..."
          value={label}
          onClick={() => setPopoverOpen(true)}
        />

        {hasImage && (
          <button
            type="button"
            className="search-bar-icon-btn"
            title="Clear"
            onClick={onReset}
          >
            ✕
          </button>
        )}

        <span className="search-bar-divider" />

        <button
          type="button"
          className="search-bar-icon-btn"
          title="Voice search (coming soon)"
        >
          🎤
        </button>

        <span className="search-bar-divider" />

        <button
          type="button"
          className="search-bar-icon-btn"
          title="Search by image"
          onClick={() => setPopoverOpen((open) => !open)}
        >
          📷
        </button>

        <button
          type="button"
          className="search-bar-submit"
          title="Search"
          disabled={!hasImage || searching}
          onClick={onSearch}
        >
          {searching ? '…' : '🔍'}
        </button>
      </div>

      {popoverOpen && (
        <ImageSearchPopover
          onFileSelected={onFileSelected}
          onUrlSelected={onUrlSelected}
          onError={onError}
          onClose={() => setPopoverOpen(false)}
        />
      )}
    </div>
  )
}
