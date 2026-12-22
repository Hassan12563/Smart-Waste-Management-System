import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../auth/useAuth'

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div className="app-loading" role="status"><span className="loading loading-spinner loading-lg text-primary" /><span>Restoring your session…</span></div>
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return <Outlet />
}
