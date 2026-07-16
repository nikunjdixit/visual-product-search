const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/search'

export async function search(params, page = 0, size = 10) {
  const { file, text, alpha } = params

  if (!file) throw new Error('Please upload an image first.')

  const formData = new FormData()
  formData.append('file', file)
  if (text?.trim()) formData.append('text', text.trim())
  if (alpha !== undefined && alpha !== null) formData.append('alpha', String(alpha))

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

export async function getSearchPage(searchId, page, size = 10) {
  const response = await fetch(`${API_URL}/${searchId}?page=${page}&size=${size}`)
  if (!response.ok) {
    const err = await safeJson(response)
    throw new Error(err?.error || `HTTP ${response.status}`)
  }
  return response.json()
}

async function safeJson(res) {
  try { return await res.json() } catch { return null }
}