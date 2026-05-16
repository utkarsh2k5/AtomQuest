import { Calendar, ClipboardList, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageWrapper } from '../../components/layout/Layout'
import { ProgressBar, SectionHeader, StatCard } from '../../components/ui'
import { useAuth } from '../../context/AuthContext'
import { useGoals } from '../../context/GoalsContext'
import { CHECK_INS } from '../../data/mockData'
import {
  calculateProgress,
  calculateWeightedScore,
  formatDate,
} from '../../utils/helpers'

const QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4']

export default function CheckIns() {
  const { user } = useAuth()
  const { myGoals, logAchievement } = useGoals()
  const [activeQuarter, setActiveQuarter] = useState('Q3')
  const checkIns = CHECK_INS.filter((c) => c.employeeId === user?.id)
  const score = calculateWeightedScore(myGoals, activeQuarter)

  const chartData = QUARTERS.map((q) => ({
    quarter: q,
    score: calculateWeightedScore(myGoals, q) * 100,
  }))

  return (
    <PageWrapper>
      <SectionHeader
        title="Quarterly Check-ins"
        description="Update actuals, preview scores, and review manager feedback."
      />

      <div className="flex flex-wrap gap-2">
        {QUARTERS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setActiveQuarter(q)}
            className={`rounded-xl px-4 py-2 font-mono text-sm transition-all ${
              activeQuarter === q
                ? 'bg-brand-600 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {q} 2026
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <StatCard label="Preview Score" value={score.toFixed(2)} icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard
          label="Goals Tracked"
          value={myGoals.length}
          icon={<ClipboardList className="h-5 w-5" />}
        />
        <StatCard
          label="Check-ins Due"
          value={checkIns.filter((c) => c.status === 'scheduled').length}
          icon={<Calendar className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h3 className="mb-4 text-lg font-semibold">Score Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#4f46e5"
                fill="url(#scoreGrad)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section className="card p-6">
          <h3 className="mb-6 text-lg font-semibold">Timeline</h3>
          <div className="ml-3 flex flex-col gap-6 border-l-2 border-slate-200">
            {checkIns.map((c, i) => (
              <div key={c.id} className="relative pl-6">
                <div
                  className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white ${
                    c.status === 'completed'
                      ? 'bg-emerald-500'
                      : i === 0
                        ? 'bg-brand-600'
                        : 'border border-slate-300 bg-slate-200'
                  }`}
                />
                <p className="font-mono text-sm font-medium">{c.type}</p>
                <p className="text-sm text-slate-500">{formatDate(c.date)}</p>
                {c.managerComment && (
                  <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                    {c.managerComment}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-slate-100 p-6">
          <h3 className="text-lg font-semibold">{activeQuarter} Actuals</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {myGoals.map((goal) => {
            const progress = calculateProgress(goal, activeQuarter)
            return (
              <div key={goal.id} className="grid gap-4 p-6 md:grid-cols-[1fr_120px_1fr] md:items-center">
                <div>
                  <h4 className="font-medium text-slate-900">{goal.title}</h4>
                  <p className="text-sm text-slate-500">
                    Target: {goal.target} · Weight: {goal.weightage}%
                  </p>
                </div>
                <input
                  type="number"
                  className="input"
                  value={goal.actuals[activeQuarter] ?? ''}
                  onChange={(e) =>
                    logAchievement(goal.id, activeQuarter, Number(e.target.value))
                  }
                  placeholder="Actual"
                />
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-mono font-medium">{progress}%</span>
                  </div>
                  <ProgressBar value={progress} />
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </PageWrapper>
  )
}
