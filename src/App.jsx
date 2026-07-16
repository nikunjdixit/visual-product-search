import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import { search, getSearchPage } from './api/searchApi.js'

const PAGE_SIZE = 10

export default function App() {
  const [imageSource, setImageSource] = useState(null)
  const [textQuery, setTextQuery] = useState('')

  const [searchId, setSearchId] = useState(null)
  const [results, setResults] = useState(null)
  const [pageInfo, setPageInfo] = useState(null)
  const [lastSearchedText, setLastSearchedText] = useState('')
  const [lastMode, setLastMode] = useState('')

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
    setError('')
  }

  function handleClearImage() {
    setImageSource(null)
    setTextQuery('')
  }

  function handleClearText() {
    setTextQuery('')
  }

  function handleReset() {
    setImageSource(null)
    setTextQuery('')
    setResults(null)
    setPageInfo(null)
    setSearchId(null)
    setLastSearchedText('')
    setLastMode('')
    setError('')
    setLatencyMs(0)
  }

  async function handleSearch() {
    if (!imageSource) {
      setError('Please upload an image first.')
      return
    }

    setSearching(true)
    setError('')
    const start = Date.now()

    try {
      const data = await search(
        {
          file: imageSource.file,
          text: textQuery.trim() || undefined,
        },
        0,
        PAGE_SIZE
      )
      setSearchId(data.searchId)
      setResults(data.results)
      setPageInfo(data)
      setLastSearchedText(textQuery.trim())
      setLastMode(data.mode || (textQuery.trim() ? 'image+text' : 'image'))
      setLatencyMs(Date.now() - start)
    } catch (err) {
      setError('Search failed: ' + err.message)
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

  const textDirty =
    results !== null && textQuery.trim() !== lastSearchedText

  return (
    <>
      <Header />
      <SearchBar
        imageSource={imageSource}
        textQuery={textQuery}
        onTextChange={setTextQuery}
        onFileSelected={handleFileSelected}
        onClearImage={handleClearImage}
        onClearText={handleClearText}
        onReset={handleReset}
        onSearch={handleSearch}
        onError={setError}
        searching={searching}
        textDirty={textDirty}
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
          lastSearchedText={lastSearchedText}
          lastMode={lastMode}
        />
      </div>
    </>
  )
}