import { useRef, useState } from 'react'
import ImageUrlBar from './ImageUrlBar.jsx'

const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export default function UploadPanel({
  imageSource,
  onFileSelected,
  onUrlSelected,
  onError,
  topK,
  onTopKChange,
  onSearch,
  onReset,
  searching,
}) {
  const fileInputRef = useRef(null)
  const [isDragOver, setIsDragOver] = useState(false)

  function validateAndSetFile(file) {
    onError('')
    if (!file) return

    if (!file.type.startsWith('image/')) {
      onError('Please select a valid image file (JPG or PNG).')
      return
    }
    if (file.size > MAX_SIZE_BYTES) {
      onError('File is too large. Max size is 5 MB.')
      return
    }

    onFileSelected(file)
  }

  function handleInputChange(e) {
    validateAndSetFile(e.target.files[0])
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragOver(false)
    validateAndSetFile(e.dataTransfer.files[0])
  }

  function handleUrlSubmitted(url) {
    onError('')
    onUrlSelected(url)
  }

  function handleReset() {
    if (fileInputRef.current) fileInputRef.current.value = ''
    onReset()
  }

  const hasImage = imageSource !== null

  return (
    <div className="panel">
      <div className="panel-title">Upload Query Image</div>

      <ImageUrlBar onUrlSubmitted={handleUrlSubmitted} />

      <div className="or-divider">
        <span>OR</span>
      </div>

      <label
        className={`upload-zone${isDragOver ? ' dragover' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
        />
        <div className="upload-icon">📸</div>
        <div className="upload-text">Drop image here or click to browse</div>
        <div className="upload-hint">JPG, PNG · Max 5 MB</div>
      </label>

      {hasImage && (
        <div className="preview">
          <img src={imageSource.previewUrl} alt="Preview" />
          <div className="preview-name">
            {imageSource.type === 'file' ? imageSource.file.name : imageSource.url}
          </div>
        </div>
      )}

      <div className="control-row">
        <label htmlFor="topK">Number of results</label>
        <select
          id="topK"
          value={topK}
          onChange={(e) => onTopKChange(Number(e.target.value))}
        >
          <option value={3}>Top 3</option>
          <option value={5}>Top 5</option>
          <option value={10}>Top 10</option>
        </select>
      </div>

      <button className="btn" disabled={!hasImage || searching} onClick={onSearch}>
        {searching ? 'Searching...' : 'Find Similar Products'}
      </button>
      <button className="btn btn-secondary" onClick={handleReset}>
        Clear
      </button>
    </div>
  )
}
