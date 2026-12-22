import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Leaf, LockKeyhole, Mail, MapPin, Recycle, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import useAuth from '../auth/useAuth'
import { getApiError } from '../lib/api'

export default function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup'
  const { user, loading, login, signup } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  if (loading) return <div className="app-loading" role="status"><span className="loading loading-spinner loading-lg text-primary" /><span>Restoring your session…</span></div>
  if (user) return <Navigate to="/dashboard" replace />

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (isSignup) await signup({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() || undefined, password: form.password })
      else await login({ email: form.email.trim(), password: form.password })
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-story">
        <Link className="auth-brand" to="/login"><span className="brand-mark brand-mark-light"><span /></span><strong>greenloop</strong></Link>
        <div className="story-content">
          <div className="story-kicker"><Sparkles size={14} /> A cleaner rhythm for every neighborhood</div>
          <h1>Good things happen when we <em>work together.</em></h1>
          <p>One connected place to keep streets cleaner, services moving, and communities thriving.</p>
          <div className="story-card">
            <div className="story-illustration" aria-hidden="true"><div className="sun-orbit" /><div className="hill hill-back" /><div className="hill hill-front" /><div className="story-bin"><span /><i /></div><div className="story-sprout"><Leaf size={31} /></div><div className="story-dot dot-one" /><div className="story-dot dot-two" /></div>
            <div className="story-card-copy"><span className="live-dot" /> BUILT FOR BETTER BLOCKS<p>Cleaner streets start with all of us.</p></div>
          </div>
        </div>
        <div className="story-footer"><span>Thoughtful service. Healthier places.</span><span><MapPin size={14} /> Made for your community</span></div>
      </section>

      <section className="auth-panel">
        <div className="auth-panel-top"><span>COMMUNITY SERVICES</span><div><ShieldCheck size={15} /> Secure access</div></div>
        <div className="auth-form-wrap">
          <div className="form-icon"><Recycle size={23} /></div>
          <p className="eyebrow">{isSignup ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}</p>
          <h2>{isSignup ? 'Create your account' : 'Sign in to Greenloop'}</h2>
          <p className="form-intro">{isSignup ? 'Get started with a citizen account in just a moment.' : 'Your community is better when we’re connected.'}</p>
          {error && <div className="form-error" role="alert">{error}</div>}
          <form onSubmit={submit} className="auth-form">
            {isSignup && <label className="field-label">Full name<div className="input-wrap"><UserRound size={17} /><input name="name" autoComplete="name" placeholder="e.g. Alex Morgan" value={form.name} onChange={update} required maxLength={100} /></div></label>}
            <label className="field-label">Email address<div className="input-wrap"><Mail size={17} /><input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update} required /></div></label>
            {isSignup && <label className="field-label">Phone number <span className="optional">Optional</span><div className="input-wrap"><span className="phone-prefix">+1</span><input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" value={form.phone} onChange={update} /></div></label>}
            <label className="field-label">Password<div className="input-wrap"><LockKeyhole size={17} /><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'} value={form.password} onChange={update} required minLength={isSignup ? 8 : 1} /><button className="password-toggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            {!isSignup && <div className="form-note"><span><ShieldCheck size={14} /> Your account is protected</span><span>Need help?</span></div>}
            <button className="submit-button" disabled={submitting}>{submitting ? <span className="loading loading-spinner loading-sm" /> : <>{isSignup ? 'Create citizen account' : 'Sign in'} <ArrowRight size={17} /></>}</button>
          </form>
          <div className="auth-switch">{isSignup ? 'Already have an account?' : 'New to Greenloop?'} <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Sign in' : 'Create an account'}</Link></div>
          {isSignup && <div className="citizen-hint"><ShieldCheck size={15} /> Public registration creates a Citizen account. Admin and Worker accounts are managed by an administrator.</div>}
        </div>
        <div className="auth-legal"><span>© 2026 Greenloop Community Services</span><span><LockKeyhole size={12} /> Privacy-first by design</span></div>
      </section>
    </div>
  )
}
