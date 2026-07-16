// Base URL for your Spring Boot backend.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/search'

/**
 * Upload image and get FIRST page + searchId.
 * Backend caches full result set in Caffeine.
 */
export async function searchByImage(file, page = 0, size = 10) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_URL}?page=${page}&size=${size}`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const err = await safeJson(response)
    throw new Error(err?.error || `HTTP ${response.status}`)
  }

  return response.json()
}

/**
 * Get next / prev page — hits cache only. No embedding, no Qdrant call.
 */
export async function getSearchPage(searchId, page, size = 10) {
  const response = await fetch(`${API_URL}/${searchId}?page=${page}&size=${size}`)

  if (!response.ok) {
    const err = await safeJson(response)
    throw new Error(err?.error || `HTTP ${response.status}`)
  }

  return response.json()
}

/**
 * Optional: search by image URL (kept for compatibility).
 */
export async function searchByImageUrl(imageUrl, page = 0, size = 10) {
  const byUrlEndpoint =
    import.meta.env.VITE_API_URL_BY_URL || `${API_URL}/by-url`

  const response = await fetch(`${byUrlEndpoint}?page=${page}&size=${size}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: imageUrl }),
  })

  if (!response.ok) {
    const err = await safeJson(response)
    throw new Error(err?.error || `HTTP ${response.status}`)
  }

  return response.json()
}

async function safeJson(res) {
  try { return await res.json() } catch { return null }
}