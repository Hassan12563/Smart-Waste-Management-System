import { useState } from 'react'
import { ArrowLeft, ArrowRight, Image, MapPin, Send } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import api, { getApiError } from '../lib/api'

const initialForm = { description: '', beforeImageUrl: '', latitude: '', longitude: '' }

export default function ReportIssue() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setError('')
    setSuccess('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    const latitude = Number(form.latitude)
    const longitude = Number(form.longitude)
    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      setError('Enter a latitude between -90 and 90.')
      return
    }
    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      setError('Enter a longitude between -180 and 180.')
      return
    }

    setSubmitting(true)
    try {
      const { data } = await api.post('/complaints', {
        description: form.description.trim(),
        beforeImageUrl: form.beforeImageUrl.trim(),
        latitude,
        longitude,
      })
      setForm(initialForm)
      setSuccess(`Your report was submitted${data.complaint?.id ? ` (reference ${data.complaint.id})` : ''}.`)
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="citizen-page">
      <Link className="complaint-back-link" to="/dashboard"><ArrowLeft size={16} /> Back to overview</Link>
      <header className="citizen-page-heading">
        <div><span className="eyebrow">CITIZEN SERVICES</span><h1>Report an issue</h1><p>Share what needs attention and where your local team can find it.</p></div>
        <span className="citizen-heading-icon"><MapPin size={22} /></span>
      </header>
      {error && <div className="complaint-alert complaint-alert-error" role="alert">{error}</div>}
      {success && <div className="complaint-alert complaint-alert-success" role="status">{success} <button type="button" onClick={() => navigate('/dashboard/complaints')}>View my complaints <ArrowRight size={15} /></button></div>}
      <form className="complaint-form-card" onSubmit={submit}>
        <div className="complaint-card-heading"><div><h2>Issue details</h2><p>Fields marked required are needed to submit your report.</p></div><span className="required-note">* Required</span></div>
        <label className="complaint-field">Description <span>*</span><textarea name="description" value={form.description} onChange={update} rows="5" placeholder="Describe the waste issue and any useful details…" required /></label>
        <label className="complaint-field">Before-image URL <span>*</span><div className="complaint-input-icon"><Image size={17} /><input name="beforeImageUrl" type="url" value={form.beforeImageUrl} onChange={update} placeholder="https://example.com/photo.jpg" required /></div><small>Paste a link to an image. Image upload is not available through the current API.</small></label>
        <div className="complaint-form-section"><div className="complaint-section-label"><MapPin size={17} /><div><strong>Issue location</strong><small>Use decimal coordinates for the reported location.</small></div></div>
          <div className="complaint-coordinate-grid">
            <label className="complaint-field">Latitude <span>*</span><input name="latitude" type="number" inputMode="decimal" min="-90" max="90" step="any" value={form.latitude} onChange={update} placeholder="e.g. 37.7749" required /></label>
            <label className="complaint-field">Longitude <span>*</span><input name="longitude" type="number" inputMode="decimal" min="-180" max="180" step="any" value={form.longitude} onChange={update} placeholder="e.g. -122.4194" required /></label>
          </div>
        </div>
        <div className="complaint-form-actions"><span>Your location is saved with this report.</span><button className="submit-button complaint-submit" type="submit" disabled={submitting}>{submitting ? <><span className="loading loading-spinner loading-sm" /> Submitting…</> : <>Submit report <Send size={16} /></>}</button></div>
      </form>
    </section>
  )
}
