import { useCallback, useEffect, useMemo, useState } from 'react'
import api, { TOKEN_KEY } from '../lib/api'
import AuthContext from './AuthContextValue'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)))

  const signOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  useEffect(() => {
    const onUnauthorized = () => setUser(null)
    window.addEventListener('greenloop:unauthorized', onUnauthorized)

    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      return () => window.removeEventListener('greenloop:unauthorized', onUnauthorized)
    }

    api.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => signOut())
      .finally(() => setLoading(false))

    return () => window.removeEventListener('greenloop:unauthorized', onUnauthorized)
  }, [signOut])

  const acceptAuthResponse = useCallback((data) => {
    localStorage.setItem(TOKEN_KEY, data.token)
    setUser(data.user)
    return data.user
  }, [])

  const login = useCallback(async (credentials) => {
    const { data } = await api.post('/auth/login', credentials)
    return acceptAuthResponse(data)
  }, [acceptAuthResponse])

  const signup = useCallback(async (details) => {
    const { data } = await api.post('/auth/signup', details)
    return acceptAuthResponse(data)
  }, [acceptAuthResponse])

  const value = useMemo(() => ({ user, loading, login, signup, signOut }), [user, loading, login, signup, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
