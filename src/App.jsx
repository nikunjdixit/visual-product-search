import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import { searchByImage, searchByImageUrl } from './api/searchApi.js'

export default function App() {
  // imageSource shape: { type: 'file', file, previewUrl } | { type: 'url', url, previewUrl } | null
  const [imageSource, setImageSource] = useState(null)
  const [topK] = useState(5)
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
      <SearchBar
        imageSource={imageSource}
        onFileSelected={handleFileSelected}
        onUrlSelected={handleUrlSelected}
        onReset={handleReset}
        onSearch={handleSearch}
        onError={setError}
        searching={searching}
      />
      <div className="results-wrap">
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
