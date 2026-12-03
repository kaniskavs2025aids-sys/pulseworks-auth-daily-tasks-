export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function parse(response) {
  let body = null
  try {
    body = await response.json()
  } catch {
    /* no JSON body */
  }
  if (!response.ok) {
    const error = new Error(body?.message || `Request failed (${response.status})`)
    error.status = response.status
    throw error
  }
  return body
}

export const getStudents = () => fetch(`${API_URL}/students`).then(parse)

export const getStudent = (id) => fetch(`${API_URL}/students/${id}`).then(parse)

export function uploadImage(file) {
  const data = new FormData()
  data.append('image', file) // field name must match upload.single('image') on the server
  return fetch(`${API_URL}/upload`, { method: 'POST', body: data }).then(parse)
}
