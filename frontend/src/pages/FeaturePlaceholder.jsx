import { ArrowLeft, CircleHelp, LockKeyhole } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const pageInfo = {
  '/dashboard/complaints': { title: 'Complaint review', text: 'Administrator complaint review tools are planned for a later phase. Citizens can already submit reports and view their own complaint history.' },
  '/dashboard/bins': { title: 'Bin network', text: 'Bin inventory management will be added in a later phase. The existing API supports listing, viewing and managing bins according to your role.' },
  '/dashboard/team': { title: 'People', text: 'Team management will be added in a later phase. The existing API allows administrators to list, create and remove accounts.' },
  '/dashboard/work': { title: 'Work updates', text: 'Worker task workflows need a worker-scoped assignment API. The current backend does not expose an assigned-task list or enforce assignment ownership.' },
}

export default function FeaturePlaceholder() {
  const location = useLocation()
  const info = pageInfo[location.pathname] || { title: 'Workspace', text: 'This workspace area will be available in a later phase.' }
  return <section className="placeholder-panel"><div className="placeholder-symbol"><CircleHelp size={25} /></div><span className="eyebrow">NEXT UP</span><h1>{info.title}</h1><p>{info.text}</p><div className="placeholder-note"><LockKeyhole size={15} /> No sample or placeholder service data is being shown.</div><Link className="back-link" to="/dashboard"><ArrowLeft size={16} /> Back to overview</Link></section>
}
