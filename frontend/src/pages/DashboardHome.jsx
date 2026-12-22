import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, ClipboardList, Leaf, MapPin, Recycle, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import useAuth from '../auth/useAuth'

const roleCopy = {
  ADMIN: { greeting: 'Your city, in good hands.', description: 'Here’s a snapshot of the services keeping your community clean and moving.', cards: [['Service overview', 'Monitor complaints, bins and people from one place.'], ['Community activity', 'Keep an eye on new reports and changing needs.'], ['Your next step', 'Review the complaint queue and keep service on track.']] },
  CITIZEN: { greeting: 'A better block starts here.', description: 'Report a concern, follow its progress, and help your neighborhood shine.', cards: [['Report an issue', 'Let your local team know where help is needed.'], ['Track a report', 'See updates on the concerns you have shared.'], ['Your impact', 'Small reports help make cleaner streets for everyone.']] },
  WORKER: { greeting: 'Ready to make a difference?', description: 'Stay connected to the work that keeps the community clean.', cards: [['Today’s work', 'Your assigned service tasks will be available here.'], ['Field updates', 'Keep bin conditions and service status current.'], ['Working together', 'Every completed task helps your neighborhood thrive.']] },
}

const actions = {
  ADMIN: [{ label: 'Review complaints', to: '/dashboard/complaints', icon: ClipboardList }, { label: 'Manage bins', to: '/dashboard/bins', icon: MapPin }, { label: 'Manage people', to: '/dashboard/team', icon: Users }],
  CITIZEN: [{ label: 'Report an issue', to: '/dashboard/report', icon: MapPin }, { label: 'My complaints', to: '/dashboard/complaints', icon: ClipboardList }],
  WORKER: [{ label: 'View work updates', to: '/dashboard/work', icon: ClipboardList }],
}

export default function DashboardHome() {
  const { user } = useAuth()
  const copy = roleCopy[user?.role] || roleCopy.CITIZEN
  const roleName = user?.role === 'ADMIN' ? 'Administrator' : user?.role === 'WORKER' ? 'Field worker' : 'Community member'
  return (
    <div className="home-page">
      <div className="welcome-strip"><div><span className="welcome-date"><CalendarDays size={14} /> YOUR COMMUNITY, CONNECTED</span><h1>{copy.greeting}</h1><p>{copy.description}</p></div><div className="welcome-art" aria-hidden="true"><div className="welcome-sun" /><div className="welcome-hill welcome-hill-a" /><div className="welcome-hill welcome-hill-b" /><Leaf className="welcome-leaf" size={43} /></div></div>
      <div className="home-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Good morning, {user?.name?.split(' ')[0] || 'there'}</h2><p>You’re signed in as <strong>{roleName}</strong>.</p></div><div className="verified-tag"><BadgeCheck size={17} /> Secure session</div></div>
      <section className="quick-actions" aria-label="Quick actions">{(actions[user?.role] || []).map(({ label, to, icon: Icon }) => <Link className="quick-action" to={to} key={to}><span className="quick-icon"><Icon size={18} /></span><span>{label}</span><ArrowRight size={16} className="quick-arrow" /></Link>)}</section>
      <div className="section-title"><div><span className="eyebrow">A SIMPLE WAY FORWARD</span><h2>How we work better</h2></div><span className="section-note"><Sparkles size={15} /> Every role makes a difference</span></div>
      <section className="feature-grid">{copy.cards.map((card, index) => <article className={`feature-card feature-card-${index + 1}`} key={card[0]}><div className="feature-card-top"><span className="feature-number">0{index + 1}</span>{index === 0 ? <Recycle size={19} /> : index === 1 ? <ShieldCheck size={19} /> : <Leaf size={19} />}</div><h3>{card[0]}</h3><p>{card[1]}</p><span className="feature-decoration" aria-hidden="true">{index === 1 ? <ArrowDownRight /> : <ArrowUpRight />}</span></article>)}</section>
      <div className="home-footnote"><div className="footnote-icon"><Leaf size={17} /></div><p><strong>A note about your dashboard</strong><span>Live service data will appear here as you open the features available to your role.</span></p></div>
    </div>
  )
}
