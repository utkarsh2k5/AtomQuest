import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  BarChart3,
  CheckCircle2,
  Flag,
  Shield,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-container items-center justify-between px-4 md:px-10">
          <div className="flex items-center gap-2">
            <Target className="h-8 w-8 text-brand-600" />
            <span className="text-xl font-bold text-slate-900">AtomQuest</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-brand-600">
              How It Works
            </a>
            <a href="#features" className="text-sm text-slate-600 hover:text-brand-600">
              Features
            </a>
            <a href="#roles" className="text-sm text-slate-600 hover:text-brand-600">
              Roles
            </a>
          </div>
          <Link to="/login" className="btn-primary text-sm">
            Sign In
          </Link>
        </div>
      </nav>

      <header className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-24 pt-32 md:px-10">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-20"
          style={{ background: 'radial-gradient(circle at right, white 0%, transparent 70%)' }}
        />
        <div className="relative z-10 mx-auto grid max-w-container items-center gap-12 lg:grid-cols-2">
          <motion.div {...fadeUp} className="flex flex-col gap-8">
            <div className="flex flex-wrap gap-3">
              {['3 Roles', 'Quarterly Check-ins', 'Audit Ready'].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-white backdrop-blur-sm"
                >
                  {pill}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              Set Goals.
              <br />
              Track Progress.
              <br />
              <span className="text-brand-200">Drive Performance.</span>
            </h1>
            <p className="max-w-xl text-lg text-white/80">
              AtomQuest gives enterprise teams absolute clarity. Align objectives, monitor key
              results, and foster a culture of high performance with our developer-grade portal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login" className="rounded-xl bg-white px-8 py-3 font-semibold text-brand-700 shadow-lg hover:bg-slate-50">
                Request Demo
              </Link>
              <a href="#features" className="rounded-xl border border-white/30 px-8 py-3 font-medium text-white backdrop-blur-sm hover:bg-white/10">
                Explore Features
              </a>
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.15 }}
            className="relative h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl lg:h-[480px]"
          >
            <motion.div className="flex h-full flex-col gap-4 rounded-xl bg-white/95 p-6 shadow-card">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-rose-400" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[72, 84, 91].map((n) => (
                  <div key={n} className="rounded-xl bg-slate-50 p-3">
                    <p className="font-mono text-2xl font-semibold text-brand-600">{n}%</p>
                    <p className="text-xs text-slate-500">Completion</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-1 items-end gap-2">
                {[30, 45, 40, 65, 85].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-brand-500/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      <main className="flex-grow bg-violet-50/30 py-16">
        <section id="how-it-works" className="mx-auto max-w-container px-4 md:px-10">
          <motion.div {...fadeUp} className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-slate-900">The Execution Engine</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              A streamlined workflow designed to eliminate friction and focus on measurable outcomes.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Flag, title: 'Define Objectives', desc: 'Set clear goals at org, team, or individual level with full alignment.' },
              { icon: TrendingUp, title: 'Track Key Results', desc: 'Monitor progress with precise metrics and regular milestone updates.' },
              { icon: CheckCircle2, title: 'Review & Adapt', desc: 'Conduct quarterly check-ins, analyze data, and calibrate strategies.' },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="card hover-lift p-8"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-slate-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto mt-24 max-w-container px-4 md:px-10">
          <motion.div {...fadeUp} className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Engineered for Clarity</h2>
            <p className="mt-4 text-slate-600">Tools designed for technical leaders who demand precision.</p>
          </motion.div>
          <div className="grid auto-rows-[200px] gap-6 md:grid-cols-4">
            <motion.div {...fadeUp} className="card flex flex-col justify-between p-8 md:col-span-2 md:row-span-2">
              <div>
                <BarChart3 className="mb-4 h-8 w-8 text-brand-600" />
                <h3 className="text-xl font-semibold">Real-time Telemetry</h3>
                <p className="mt-2 text-slate-600">Aggregate data from hundreds of goals into executive summaries.</p>
              </div>
              <div className="flex h-24 items-end gap-2">
                {[40, 60, 50, 75, 90].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-brand-500" style={{ height: `${h}%` }} />
                ))}
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="card p-6 md:col-span-2">
              <Shield className="mb-4 h-8 w-8 text-brand-600" />
              <h3 className="text-lg font-semibold">Audit-Ready Compliance</h3>
              <p className="mt-2 text-sm text-slate-600">Immutable logs of modifications, check-ins, and approvals.</p>
            </motion.div>
            <motion.div {...fadeUp} className="card p-6">
              <Zap className="mb-4 h-6 w-6 text-brand-600" />
              <h3 className="font-semibold">Fast Navigation</h3>
              <p className="mt-2 text-sm text-slate-500">Command-K style access anywhere.</p>
            </motion.div>
            <motion.div {...fadeUp} className="card bg-gradient-to-br from-white to-brand-50 p-6">
              <Target className="mb-4 h-6 w-6 text-brand-600" />
              <h3 className="font-semibold">Smart Scoring</h3>
              <p className="mt-2 text-sm text-slate-500">Weighted performance calculations.</p>
            </motion.div>
          </div>
        </section>

        <section id="roles" className="mx-auto mt-24 max-w-container px-4 md:px-10">
          <motion.div {...fadeUp} className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900">Tailored Perspectives</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Contextual interfaces for each organizational role.
            </p>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { role: 'Employee', desc: 'Personal dashboards, goal sheets, and check-ins.', items: ['Goal Dashboard', 'Quick Updates', 'Peer Recognition'] },
              { role: 'Manager', desc: 'Team velocity, approvals, and 1-on-1 agendas.', items: ['Team Heatmaps', 'Approvals', 'Resource Allocation'], highlight: true },
              { role: 'Admin', desc: 'Org-wide analytics, cycles, and compliance.', items: ['Org Analytics', 'Cycle Management', 'Audit Logs'] },
            ].map((card, i) => (
              <motion.div
                key={card.role}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className={`card flex flex-col p-8 text-center ${card.highlight ? 'border-2 border-brand-200 shadow-elevated md:-translate-y-4' : ''}`}
              >
                <h3 className="text-xl font-semibold">{card.role}</h3>
                <p className="mt-3 text-slate-600">{card.desc}</p>
                <ul className="mt-6 space-y-2 text-left text-sm text-slate-600">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-10">
          <p className="text-sm text-slate-500">© 2026 AtomQuest Enterprise. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-brand-600">Privacy</a>
            <a href="#" className="hover:text-brand-600">Terms</a>
            <a href="#" className="hover:text-brand-600">Security</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
