import { useEffect, useRef, useState } from 'react'
import ImageSearchPopover from './ImageSearchPopover.jsx'

export default function SearchBar({
  imageSource,
  textQuery,
  onTextChange,
  onFileSelected,
  onClearImage,
  onClearText,
  onSearch,
  onError,
  searching,
  textDirty,
}) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const barRef = useRef(null)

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
  const canSubmit = !searching && hasImage

  return (
    <div className="search-wrap" ref={barRef}>
      <div className={`search-bar ${textDirty ? 'refine-pending' : ''}`}>
        {hasImage ? (
          <>
            <img
              src={imageSource.previewUrl}
              alt="thumb"
              className="search-bar-thumb"
            />

            <div className="search-bar-label">
              <span className="filename">
                {imageSource.file?.name || 'Image'}
              </span>

              {textQuery.trim() && (
                <span className="text-chip">
                  &ldquo;{textQuery.trim()}&rdquo;
                  <button
                    className="text-chip-x"
                    onClick={onClearText}
                    title="Remove text"
                  >
                    ✕
                  </button>
                </span>
              )}
            </div>

            <button
              className="search-bar-icon-btn"
              onClick={onClearImage}
              title="Remove image"
            >
              ✕
            </button>
          </>
        ) : (
          <div className="search-bar-placeholder">
            Click 📷 to upload an image and start searching
          </div>
        )}

        <div className="search-bar-divider" />

        <button
          className="search-bar-icon-btn"
          onClick={() => setPopoverOpen((open) => !open)}
          title={hasImage ? 'Change image or refine text' : 'Upload image'}
        >
          📷
        </button>

        <button
          className="search-bar-submit"
          onClick={onSearch}
          disabled={!canSubmit}
          title={textDirty ? 'Refine search' : 'Search'}
        >
          {searching ? '…' : '🔍'}
        </button>
      </div>

      {textDirty && (
        <div className="refine-hint">
          ✨ Press 🔍 to refine your search with the updated text
        </div>
      )}

      {popoverOpen && (
        <ImageSearchPopover
          currentPreviewUrl={imageSource?.previewUrl}
          currentText={textQuery}
          onTextChange={onTextChange}
          onFileSelected={onFileSelected}
          onError={onError}
          onClose={() => setPopoverOpen(false)}
        />
      )}
    </div>
  )
}