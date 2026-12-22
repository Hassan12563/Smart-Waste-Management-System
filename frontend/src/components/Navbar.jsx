import { LogOut, Menu } from 'lucide-react'
import useAuth from '../auth/useAuth'

const roleLabel = { ADMIN: 'Administrator', CITIZEN: 'Citizen account', WORKER: 'Field worker' }

export default function Navbar({ onMenuClick }) {
  const { user, signOut } = useAuth()
  const initials = user?.name?.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'U'
  return (
    <header className="topbar">
      <button className="icon-button menu-trigger" aria-label="Open navigation" onClick={onMenuClick}><Menu size={21} /></button>
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{roleLabel[user?.role] || 'Dashboard'}</strong></div>
      <div className="topbar-actions">
        <div className="topbar-divider" />
        <div className="user-chip"><div className="avatar-initials">{initials}</div><div className="user-chip-copy"><strong>{user?.name}</strong><small>{roleLabel[user?.role]}</small></div></div>
        <button className="icon-button logout-trigger" aria-label="Sign out" title="Sign out" onClick={signOut}><LogOut size={17} /></button>
      </div>
    </header>
  )
}
