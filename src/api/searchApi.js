// Base URL for your Spring Boot backend.
// Override by creating a .env file with VITE_API_URL=http://localhost:8080/api/search
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/search'

/**
 * Sends the selected image + topK to the backend and returns the JSON results.
 * @param {File} file
 * @param {number} topK
 * @returns {Promise<Array>}
 */
export async function searchByImage(file, topK) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('topK', topK)

  const response = await fetch(API_URL, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response.json()
}

/**
 * Sends an image URL (instead of an uploaded file) + topK to the backend.
 * Requires a backend endpoint that accepts JSON { imageUrl, topK } and
 * fetches the image itself (avoids browser CORS issues fetching arbitrary
 * image URLs directly from the frontend). Adjust the URL below to match
 * your actual backend route.
 * @param {string} imageUrl
 * @param {number} topK
 * @returns {Promise<Array>}
 */
export async function searchByImageUrl(imageUrl, topK) {
  const byUrlEndpoint = import.meta.env.VITE_API_URL_BY_URL || `${API_URL}/by-url`

  const response = await fetch(byUrlEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageUrl, topK }),
  })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response.json()
}
