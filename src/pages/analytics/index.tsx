import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageWrapper } from '../../components/layout/Layout'
import { SectionHeader, StatCard } from '../../components/ui'
import { ANALYTICS_DATA } from '../../data/mockData'
import { BarChart3, PieChart as PieIcon, TrendingUp } from 'lucide-react'

const PIE_COLORS = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe']

export default function AnalyticsPage() {
  return (
    <PageWrapper>
      <SectionHeader
        title="Analytics"
        description="Organization performance intelligence and thrust area insights."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Avg Score" value="0.84" icon={<TrendingUp className="h-5 w-5" />} trend="+6% QoQ" trendUp />
        <StatCard label="Completion Rate" value="85%" icon={<BarChart3 className="h-5 w-5" />} trend="+11% YoY" trendUp />
        <StatCard label="Active Goals" value={402} icon={<BarChart3 className="h-5 w-5" />} />
        <StatCard label="Departments" value={5} icon={<PieIcon className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold">QoQ Performance Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={ANALYTICS_DATA.qoqTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 1]} />
              <Tooltip formatter={(v) => (typeof v === 'number' ? v.toFixed(2) : v)} />
              <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold">Completion Rate</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={ANALYTICS_DATA.completionRate}>
              <defs>
                <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="rate" stroke="#4f46e5" fill="url(#compGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold">Department Performance</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ANALYTICS_DATA.departmentPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 1]} tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} />
              <Tooltip />
              <Bar dataKey="score" fill="#4f46e5" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold">Thrust Area Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={ANALYTICS_DATA.thrustAreas}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
              >
                {ANALYTICS_DATA.thrustAreas.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.section>
      </div>
    </PageWrapper>
  )
}
