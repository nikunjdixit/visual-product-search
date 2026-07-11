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
