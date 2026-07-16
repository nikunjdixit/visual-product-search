import { useRef, useState } from 'react'

const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export default function ImageSearchPopover({
  currentPreviewUrl,
  currentText,
  onTextChange,
  onFileSelected,
  onError,
  onClose,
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

  const hasImage = Boolean(currentPreviewUrl)

  return (
    <div className="image-popover">
      <div className="image-popover-title">
        {hasImage ? 'Change image or add text to refine' : 'Search by image'}
      </div>

      <div
        className={`upload-zone ${isDragOver ? 'dragover' : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          onChange={handleInputChange}
        />

        {hasImage ? (
          <div className="preview">
            <img src={currentPreviewUrl} alt="Preview" className="popover-preview-img" />
            <div className="upload-hint">Click or drop to replace</div>
          </div>
        ) : (
          <>
            <div className="upload-icon">📸</div>
            <div className="upload-text">Drop image here or click to browse</div>
            <div className="upload-hint">JPG, PNG · Max 5 MB</div>
          </>
        )}
      </div>

      {/* Text refinement */}
      <div className="refine-block">
        <label className="refine-label">
          Add text to customize {hasImage ? '' : '(after uploading an image)'}
        </label>
        <input
          type="text"
          className="refine-input"
          placeholder='e.g. "wooden legs", "red color", "large size"'
          value={currentText}
          onChange={(e) => onTextChange(e.target.value)}
          disabled={!hasImage}
          maxLength={200}
        />
        <div className="refine-hint-small">
          Text is optional. Used only when an image is uploaded.
        </div>
      </div>

      <button className="btn" onClick={onClose}>
        Done
      </button>
    </div>
  )
}