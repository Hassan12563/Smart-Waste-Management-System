import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import useAuth from '../auth/useAuth'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()
  return (
    <div className="dashboard-frame">
      <Sidebar role={user?.role} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="dashboard-main">
        <Navbar onMenuClick={() => setMenuOpen(true)} />
        <main className="dashboard-content"><Outlet /></main>
      </div>
    </div>
  )
}
