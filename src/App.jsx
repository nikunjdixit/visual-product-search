import { useState } from 'react'
import Header from './components/Header.jsx'
import UploadPanel from './components/UploadPanel.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import { searchByImage, searchByImageUrl } from './api/searchApi.js'

export default function App() {
  // imageSource shape: { type: 'file', file, previewUrl } | { type: 'url', url, previewUrl } | null
  const [imageSource, setImageSource] = useState(null)
  const [topK, setTopK] = useState(5)
  const [results, setResults] = useState(null) // null = no search yet
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [latencyMs, setLatencyMs] = useState(0)

  function handleFileSelected(file) {
    setImageSource({
      type: 'file',
      file,
      previewUrl: URL.createObjectURL(file),
    })
  }

  function handleUrlSelected(url) {
    setImageSource({
      type: 'url',
      url,
      previewUrl: url,
    })
  }

  function handleReset() {
    setImageSource(null)
    setResults(null)
    setError('')
    setLatencyMs(0)
  }

  async function handleSearch() {
    if (!imageSource) return

    setSearching(true)
    setError('')

    const start = Date.now()
    try {
      const data =
        imageSource.type === 'file'
          ? await searchByImage(imageSource.file, topK)
          : await searchByImageUrl(imageSource.url, topK)

      setResults(data)
      setLatencyMs(Date.now() - start)
    } catch (err) {
      setError('Search failed: ' + err.message)
      setResults(null)
    } finally {
      setSearching(false)
    }
  }

  return (
    <>
      <Header />
      <div className="main-grid">
        <UploadPanel
          imageSource={imageSource}
          onFileSelected={handleFileSelected}
          onUrlSelected={handleUrlSelected}
          onError={setError}
          topK={topK}
          onTopKChange={setTopK}
          onSearch={handleSearch}
          onReset={handleReset}
          searching={searching}
        />
        <ResultsPanel
          results={results}
          searching={searching}
          error={error}
          latencyMs={latencyMs}
        />
      </div>
    </>
  )
}
