import { useState } from 'react'

export default function ImageUrlBar({ onUrlSubmitted }) {
  const [value, setValue] = useState('')
  const [localError, setLocalError] = useState('')

  function isLikelyImageUrl(str) {
    try {
      const parsed = new URL(str)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    setLocalError('')

    if (!trimmed) return
    if (!isLikelyImageUrl(trimmed)) {
      setLocalError('Enter a valid image URL (starting with http:// or https://).')
      return
    }

    onUrlSubmitted(trimmed)
  }

  return (
    <form className="url-bar" onSubmit={handleSubmit}>
      <span className="url-bar-icon">🔗</span>
      <input
        type="text"
        className="url-bar-input"
        placeholder="Paste an image URL..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="url-bar-btn">
        Use link
      </button>
      {localError && <div className="url-bar-error">{localError}</div>}
    </form>
  )
}
