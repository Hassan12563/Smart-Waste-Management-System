import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, ClipboardList, MapPin, RefreshCw } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import useAuth from '../auth/useAuth'
import FeaturePlaceholder from './FeaturePlaceholder'
import api, { getApiError } from '../lib/api'

const statusLabels = {
  PENDING: 'Pending',
  ASSIGNED: 'Assigned',
  IN_PROGRESS: 'In progress',
  RESOLVED: 'Resolved',
  REJECTED: 'Rejected',
}

function formatDate(value) {
  if (!value) return 'Date unavailable'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

function StatusBadge({ status }) {
  const label = statusLabels[status] || status || 'Unknown'
  return <span className={`complaint-status status-${String(status || 'unknown').toLowerCase()}`}>{label}</span>
}

export function CitizenComplaintsRoute() {
  const { user } = useAuth()
  return user?.role === 'CITIZEN' ? <CitizenComplaints /> : <FeaturePlaceholder />
}

export function CitizenComplaintDetailRoute() {
  const { user } = useAuth()
  const { id } = useParams()
  return user?.role === 'CITIZEN' ? <CitizenComplaintDetail key={id} id={id} /> : <FeaturePlaceholder />
}

function CitizenComplaints() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let active = true
    api.get('/complaints')
      .then(({ data }) => {
        if (active) setComplaints(Array.isArray(data.complaints) ? data.complaints : [])
      })
      .catch((requestError) => {
        if (active) setError(getApiError(requestError))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [reload])

  return (
    <section className="citizen-page">
      <header className="citizen-page-heading">
        <div><span className="eyebrow">CITIZEN SERVICES</span><h1>My complaints</h1><p>Review reports submitted from your account and follow their status.</p></div>
        <Link className="submit-button complaint-heading-action" to="/dashboard/report">Report an issue <ArrowRight size={16} /></Link>
      </header>
      {error && <div className="complaint-alert complaint-alert-error" role="alert">{error}<button type="button" onClick={() => { setLoading(true); setError(''); setReload((value) => value + 1) }}><RefreshCw size={15} /> Try again</button></div>}
      {loading ? <div className="complaint-state" role="status"><span className="loading loading-spinner loading-md text-primary" />Loading your complaints…</div>
        : error ? null
          : complaints.length === 0 ? <div className="complaint-empty"><span className="complaint-empty-icon"><ClipboardList size={24} /></span><h2>No complaints yet</h2><p>When you report an issue, it will appear here with its current status.</p><Link className="submit-button" to="/dashboard/report">Report an issue <ArrowRight size={16} /></Link></div>
            : <div className="complaint-list" aria-label="Your complaints">{complaints.map((complaint) => <article className="complaint-list-card" key={complaint.id}>
              <div className="complaint-list-card-main"><div className="complaint-list-meta"><StatusBadge status={complaint.status} /><span><CalendarDays size={14} />{formatDate(complaint.createdAt)}</span></div><h2>{complaint.description}</h2><div className="complaint-location"><MapPin size={14} />{complaint.latitude}, {complaint.longitude}</div></div>
              <Link className="complaint-detail-link" to={`/dashboard/complaints/${encodeURIComponent(complaint.id)}`} aria-label={`View complaint submitted ${formatDate(complaint.createdAt)}`}>Details <ArrowRight size={16} /></Link>
            </article>)}</div>}
      <Link className="complaint-back-link complaint-list-back" to="/dashboard"><ArrowLeft size={16} /> Back to overview</Link>
    </section>
  )
}

function CitizenComplaintDetail({ id }) {
  const [complaint, setComplaint] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let active = true
    api.get(`/complaints/${encodeURIComponent(id)}`)
      .then(({ data }) => {
        if (active) setComplaint(data.complaint || null)
      })
      .catch((requestError) => {
        if (active) setError(getApiError(requestError))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [id, reload])

  return (
    <section className="citizen-page">
      <Link className="complaint-back-link" to="/dashboard/complaints"><ArrowLeft size={16} /> Back to my complaints</Link>
      <header className="citizen-page-heading"><div><span className="eyebrow">COMPLAINT DETAILS</span><h1>Report details</h1><p>Submission information and the latest status.</p></div></header>
      {loading ? <div className="complaint-state" role="status"><span className="loading loading-spinner loading-md text-primary" />Loading complaint…</div>
        : error ? <div className="complaint-alert complaint-alert-error" role="alert">{error}<button type="button" onClick={() => { setLoading(true); setError(''); setReload((value) => value + 1) }}><RefreshCw size={15} /> Try again</button></div>
          : complaint ? <article className="complaint-detail-card">
            <div className="complaint-detail-top"><StatusBadge status={complaint.status} /><span>Submitted {formatDate(complaint.createdAt)}</span></div>
            <h2>Description</h2><p className="complaint-detail-description">{complaint.description}</p>
            <div className="complaint-detail-grid"><div><span className="complaint-detail-label">Location coordinates</span><p><MapPin size={15} />{complaint.latitude}, {complaint.longitude}</p></div><div><span className="complaint-detail-label">Report reference</span><p className="complaint-reference">{complaint.id}</p></div></div>
            <div className="complaint-image-section"><span className="complaint-detail-label">Before image</span><a href={complaint.beforeImageUrl} target="_blank" rel="noreferrer">Open submitted image <ArrowRight size={14} /></a>{complaint.afterImageUrl && <><span className="complaint-detail-label complaint-after-label">After image</span><a href={complaint.afterImageUrl} target="_blank" rel="noreferrer">Open resolution image <ArrowRight size={14} /></a></>}</div>
            {complaint.resolvedAt && <div className="complaint-resolved-note">Resolved {formatDate(complaint.resolvedAt)}</div>}
          </article> : <div className="complaint-alert complaint-alert-error" role="alert">The complaint response did not include a record.</div>}
    </section>
  )
}
