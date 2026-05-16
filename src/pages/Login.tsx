import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Target } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import type { UserRole } from '../data/mockData'
import { roleDashboardPath } from '../utils/helpers'

export default function Login() {
  const { login, loginAsRole, error } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(email, password)) {
      const stored = localStorage.getItem('atomquest_user')
      if (stored) {
        const user = JSON.parse(stored) as { role: UserRole }
        navigate(roleDashboardPath(user.role))
      }
    }
  }

  const handleDemo = (role: UserRole) => {
    loginAsRole(role)
    navigate(roleDashboardPath(role))
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-slate-50 to-indigo-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card relative w-full max-w-md overflow-hidden p-8 shadow-elevated"
      >
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-brand-600 to-brand-500" />
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
            <Target className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">AtomQuest</h1>
          <p className="text-slate-500">Sign in to your enterprise workspace</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="label mb-2 block" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="label" htmlFor="password">
                Password
              </label>
              <a href="#" className="text-sm text-brand-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            Remember me for 30 days
          </label>
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
          )}
          <button type="submit" className="btn-primary mt-2 w-full">
            Sign In
          </button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Or demo login
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {(['employee', 'manager', 'admin'] as UserRole[]).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => handleDemo(role)}
              className="btn-secondary py-2 text-xs capitalize"
            >
              {role}
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link to="/landing" className="text-brand-600 hover:underline">
            ← Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
