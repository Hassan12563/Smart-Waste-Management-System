import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import AuthPage from './pages/AuthPage'
import DashboardHome from './pages/DashboardHome'
import FeaturePlaceholder from './pages/FeaturePlaceholder'
import ReportIssue from './pages/ReportIssue'
import { CitizenComplaintDetailRoute, CitizenComplaintsRoute } from './pages/CitizenComplaints'

const roles = ['ADMIN', 'CITIZEN', 'WORKER']

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
      <Route element={<ProtectedRoute allowedRoles={roles} />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="complaints" element={<CitizenComplaintsRoute />} />
          <Route path="complaints/:id" element={<CitizenComplaintDetailRoute />} />
          <Route path="bins" element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route index element={<FeaturePlaceholder />} />
          </Route>
          <Route path="team" element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route index element={<FeaturePlaceholder />} />
          </Route>
          <Route path="report" element={<ProtectedRoute allowedRoles={['CITIZEN']} />}>
            <Route index element={<ReportIssue />} />
          </Route>
          <Route path="work" element={<ProtectedRoute allowedRoles={['WORKER']} />}>
            <Route index element={<FeaturePlaceholder />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
