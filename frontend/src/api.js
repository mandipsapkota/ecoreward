const API_URL = 'http://127.0.0.1:8000/api'

async function request(path, method = 'GET', body = null, token = null) {
  const headers = {}
  let payload = null

  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  } else {
    payload = body
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: payload,
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw err
  }
  return response.json().catch(() => null)
}

export const registerUser = (payload) => request('/register/', 'POST', payload)
export const loginUser = (payload) => request('/token/', 'POST', payload)
export const getProfile = (token) => request('/profile/', 'GET', null, token)
export const getLeaderboard = () => request('/leaderboard/')
export const submitScore = (points, token) => request('/scores/', 'POST', { points }, token)
export const detectImage = (imageFile, token) => {
  const data = new FormData()
  data.append('image', imageFile)
  return request('/detect/', 'POST', data, token)
}
