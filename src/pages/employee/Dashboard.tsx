import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
} from 'lucide-react'
import { PageWrapper } from '../../components/layout/Layout'
import {
  GoalProgressBadge,
  ProgressBar,
  StatCard,
} from '../../components/ui'
import { useAuth } from '../../context/AuthContext'
import { useGoals } from '../../context/GoalsContext'
import { CHECK_INS } from '../../data/mockData'
import {
  calculateProgress,
  calculateWeightedScore,
  formatDate,
} from '../../utils/helpers'

export default function EmployeeDashboard() {
  const { user } = useAuth()
  const { myGoals } = useGoals()
  const checkIns = CHECK_INS.filter((c) => c.employeeId === user?.id)
  const weightedScore = calculateWeightedScore(myGoals)
  const approved = myGoals.filter((g) => g.approvalStatus === 'approved').length
  const pending = myGoals.filter((g) => g.approvalStatus === 'pending').length

  return (
    <PageWrapper>
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-white"
      >
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Welcome back, {user?.name.split(' ')[0]}.
          </h2>
          <p className="mt-2 text-lg text-white/90">
            You have {checkIns.filter((c) => c.status === 'scheduled').length} upcoming
            check-ins. Weighted score pacing at {(weightedScore * 100).toFixed(0)}%.
          </p>
        </div>
      </motion.section>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Goals"
          value={myGoals.length}
          icon={<Target className="h-5 w-5" />}
          trend="+1 this quarter"
          trendUp
        />
        <StatCard
          label="Approved Goals"
          value={approved}
          icon={<CheckCircle className="h-5 w-5" />}
          trend={`${myGoals.length ? Math.round((approved / myGoals.length) * 100) : 0}% alignment`}
        />
        <StatCard
          label="Weighted Score"
          value={weightedScore.toFixed(2)}
          icon={<TrendingUp className="h-5 w-5" />}
          trend="+0.05 from Q2"
          trendUp
        />
        <StatCard
          label="Pending Reviews"
          value={pending}
          icon={<Clock className="h-5 w-5" />}
          trend="2 due this week"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <h3 className="text-lg font-semibold text-slate-900">Active Objectives</h3>
            <Link
              to="/employee/goals"
              className="flex items-center gap-1 font-mono text-sm text-brand-600 hover:text-brand-700"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {myGoals.map((goal) => {
              const progress = calculateProgress(goal)
              return (
                <div
                  key={goal.id}
                  className="group cursor-pointer p-6 transition-colors hover:bg-slate-50"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-900 group-hover:text-brand-600">
                        {goal.title}
                      </h4>
                      <p className="mt-1 text-sm text-slate-500">{goal.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <GoalProgressBadge progress={progress} />
                      <div className="text-right font-mono">
                        <div className="text-sm font-medium">{progress}%</div>
                        <div className="text-xs text-slate-500">Wt: {goal.weightage}%</div>
                      </div>
                    </div>
                  </div>
                  <ProgressBar
                    value={progress}
                    variant={
                      progress >= 70 ? 'success' : progress >= 40 ? 'warning' : 'danger'
                    }
                  />
                </div>
              )
            })}
          </div>
        </section>

        <div className="flex flex-col gap-6">
          <section className="card p-6">
            <h3 className="mb-4 text-lg font-semibold">Performance Trend</h3>
            <div className="flex h-40 items-end gap-2 rounded-xl bg-slate-50 p-4">
              {[30, 45, 40, 65, 85].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-brand-500/70 transition-colors hover:bg-brand-600"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </section>

          <section className="card flex-1 p-6">
            <h3 className="mb-6 text-lg font-semibold">Q3 Check-ins</h3>
            <div className="ml-3 flex flex-col gap-6 border-l-2 border-slate-200">
              {checkIns.slice(0, 3).map((c, i) => (
                <div key={c.id} className="relative pl-6">
                  <div
                    className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white ${
                      i === 0 ? 'bg-brand-600' : 'border border-slate-300 bg-slate-200'
                    }`}
                  />
                  <p className="font-mono text-sm font-medium">{c.type}</p>
                  <p className="text-sm text-slate-500">
                    {formatDate(c.date)} · {c.status}
                  </p>
                </div>
              ))}
            </div>
            <Link to="/employee/checkins" className="btn-secondary mt-6 w-full text-sm">
              View Check-ins
            </Link>
          </section>
        </div>
      </div>
    </PageWrapper>
  )
}
