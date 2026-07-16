import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import {
  searchByImage,
  searchByImageUrl,
  getSearchPage,
} from './api/searchApi.js'

const PAGE_SIZE = 10

export default function App() {
  const [imageSource, setImageSource] = useState(null)

  // Pagination-aware state
  const [searchId, setSearchId] = useState(null)
  const [results, setResults] = useState(null) // null = no search yet
  const [pageInfo, setPageInfo] = useState(null)

  const [searching, setSearching] = useState(false)
  const [paging, setPaging] = useState(false)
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
    setImageSource({ type: 'url', url, previewUrl: url })
  }

  function handleReset() {
    setImageSource(null)
    setResults(null)
    setPageInfo(null)
    setSearchId(null)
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
          ? await searchByImage(imageSource.file, 0, PAGE_SIZE)
          : await searchByImageUrl(imageSource.url, 0, PAGE_SIZE)

      setSearchId(data.searchId)
      setResults(data.results)
      setPageInfo(data)
      setLatencyMs(Date.now() - start)
    } catch (err) {
      setError('Search failed: ' + err.message)
      setResults(null)
      setPageInfo(null)
      setSearchId(null)
    } finally {
      setSearching(false)
    }
  }

  async function handlePageChange(nextPage) {
    if (!searchId) return

    setPaging(true)
    setError('')
    const start = Date.now()

    try {
      const data = await getSearchPage(searchId, nextPage, PAGE_SIZE)
      setResults(data.results)
      setPageInfo(data)
      setLatencyMs(Date.now() - start)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError('Failed to load page: ' + err.message)
    } finally {
      setPaging(false)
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
          paging={paging}
          error={error}
          latencyMs={latencyMs}
          pageInfo={pageInfo}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  )
}
 