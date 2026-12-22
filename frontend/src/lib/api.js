import axios from 'axios'

export const TOKEN_KEY = 'greenloop_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('greenloop:unauthorized'))
    }
    return Promise.reject(error)
  },
)

export function getApiError(error) {
  if (!error.response) return 'Could not reach the service. Check your connection and try again.'
  return error.response.data?.message || 'Something went wrong. Please try again.'
}

export default api
