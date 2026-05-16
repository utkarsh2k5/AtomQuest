import { Routes, Route } from 'react-router-dom'
import { Shield, Unlock, Users } from 'lucide-react'
import { PageWrapper } from '../../components/layout/Layout'
import { Badge, SectionHeader, StatCard } from '../../components/ui'
import { useGoals } from '../../context/GoalsContext'
import { formatDateTime } from '../../utils/helpers'

function AdminOverview() {
  const { auditLog } = useGoals()

  return (
    <PageWrapper>
      <SectionHeader
        title="Admin Overview"
        description="Organization-wide governance, cycles, and compliance."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Users" value={248} icon={<Users className="h-5 w-5" />} />
        <StatCard label="Open Cycles" value={1} icon={<Shield className="h-5 w-5" />} />
        <StatCard label="Compliance" value="98%" icon={<Shield className="h-5 w-5" />} trend="Audit ready" trendUp />
        <StatCard label="Departments" value={12} icon={<Users className="h-5 w-5" />} />
      </div>
      <section className="card p-6">
        <h3 className="mb-4 text-lg font-semibold">Recent Audit Activity</h3>
        <div className="space-y-3">
          {auditLog.slice(0, 5).map((entry) => (
            <div
              key={entry.id}
              className="flex flex-col gap-1 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-slate-900">{entry.action}</p>
                <p className="text-sm text-slate-500">{entry.details}</p>
              </div>
              <div className="text-right text-sm text-slate-500">
                <p>{entry.actor}</p>
                <p className="font-mono text-xs">{formatDateTime(entry.timestamp)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  )
}

function AdminCycles() {
  const { adminUnlockGoal } = useGoals()

  return (
    <PageWrapper>
      <SectionHeader title="Cycle Management" description="Control review periods and goal editing windows." />
      <div className="card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-semibold">Q3 2026 — Goal Setting</h4>
            <p className="text-sm text-slate-500">Product Engineering · Locked</p>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => adminUnlockGoal('Q3-2026', 'Product Engineering')}
          >
            <Unlock className="mr-2 inline h-4 w-4" />
            Unlock for Editing
          </button>
        </div>
      </div>
    </PageWrapper>
  )
}

function AdminUsers() {
  const users = [
    { name: 'Alex Morgan', role: 'employee', dept: 'Engineering' },
    { name: 'Sarah Chen', role: 'manager', dept: 'Engineering' },
    { name: 'James Wright', role: 'admin', dept: 'People Ops' },
  ]

  return (
    <PageWrapper>
      <SectionHeader title="User Management" description="Manage roles and department assignments." />
      <section className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-500">
              <th className="p-4 font-mono text-xs uppercase">Name</th>
              <th className="p-4 font-mono text-xs uppercase">Role</th>
              <th className="p-4 font-mono text-xs uppercase">Department</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.name} className="border-b border-slate-50">
                <td className="p-4 font-medium">{u.name}</td>
                <td className="p-4 capitalize">{u.role}</td>
                <td className="p-4 text-slate-500">{u.dept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </PageWrapper>
  )
}

function AdminAudit() {
  const { auditLog } = useGoals()

  return (
    <PageWrapper>
      <SectionHeader title="Audit Trail" description="Immutable log of all system actions." />
      <section className="card divide-y divide-slate-100">
        {auditLog.map((entry) => (
          <div key={entry.id} className="flex flex-col gap-2 p-6 sm:flex-row sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="neutral">{entry.action}</Badge>
                <span className="text-sm text-slate-500">{entry.entity}</span>
              </div>
              <p className="mt-2 text-slate-700">{entry.details}</p>
            </div>
            <div className="text-sm text-slate-500">
              <p>{entry.actor}</p>
              <p className="font-mono text-xs">{formatDateTime(entry.timestamp)}</p>
            </div>
          </div>
        ))}
      </section>
    </PageWrapper>
  )
}

function AdminReports() {
  return (
    <PageWrapper>
      <SectionHeader title="Org Reports" description="Executive summaries and compliance exports." />
      <div className="card p-8 text-center text-slate-500">
        Organization-wide report builder coming soon.
      </div>
    </PageWrapper>
  )
}

export default function AdminRoutes() {
  return (
    <Routes>
      <Route index element={<AdminOverview />} />
      <Route path="cycles" element={<AdminCycles />} />
      <Route path="users" element={<AdminUsers />} />
      <Route path="audit" element={<AdminAudit />} />
      <Route path="reports" element={<AdminReports />} />
    </Routes>
  )
}
