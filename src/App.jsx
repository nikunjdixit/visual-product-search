import { useState } from 'react'
import Header from './components/Header.jsx'
import UploadPanel from './components/UploadPanel.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import { searchByImage } from './api/searchApi.js'

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [topK, setTopK] = useState(5)
  const [results, setResults] = useState(null) // null = no search yet
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [latencyMs, setLatencyMs] = useState(0)

  function handleFileSelected(file) {
    setSelectedFile(file)
  }

  function handleReset() {
    setSelectedFile(null)
    setResults(null)
    setError('')
    setLatencyMs(0)
  }

  async function handleSearch() {
    if (!selectedFile) return

    setSearching(true)
    setError('')

    const start = Date.now()
    try {
      const data = await searchByImage(selectedFile, topK)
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
          selectedFile={selectedFile}
          onFileSelected={handleFileSelected}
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
