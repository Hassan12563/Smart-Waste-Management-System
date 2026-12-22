import { NavLink } from 'react-router-dom'
import { Activity, ClipboardList, LayoutDashboard, MapPin, Users, X } from 'lucide-react'

const navigation = {
  ADMIN: [
    { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Complaints', to: '/dashboard/complaints', icon: ClipboardList },
    { label: 'Bin network', to: '/dashboard/bins', icon: MapPin },
    { label: 'People', to: '/dashboard/team', icon: Users },
  ],
  CITIZEN: [
    { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
    { label: 'My complaints', to: '/dashboard/complaints', icon: ClipboardList },
    { label: 'Report an issue', to: '/dashboard/report', icon: MapPin },
  ],
  WORKER: [
    { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Work updates', to: '/dashboard/work', icon: Activity },
  ],
}

export default function Sidebar({ role, open, onClose }) {
  const links = navigation[role] || []
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true"><span /></div>
          <div><strong>greenloop</strong><small>Waste, well managed.</small></div>
          <button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}><X size={19} /></button>
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-links">
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/dashboard'} onClick={onClose} className={({ isActive }) => `side-link${isActive ? ' side-link-active' : ''}`}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom"><div className="sidebar-leaf">✳</div><p>Small actions.<br /><strong>Cleaner communities.</strong></p></div>
      </aside>
    </>
  )
}
