import { useRef, useState } from 'react'
import ImageUrlBar from './ImageUrlBar.jsx'

const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export default function ImageSearchPopover({ onFileSelected, onUrlSelected, onError, onClose }) {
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
    onClose()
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
    onClose()
  }

  return (
    <div className="image-popover">
      <div className="image-popover-title">Search by image</div>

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
    </div>
  )
}
