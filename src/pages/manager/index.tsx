import { useState } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import {
  CheckCircle,
  Clock,
  RotateCcw,
  Users,
} from 'lucide-react'
import { PageWrapper } from '../../components/layout/Layout'
import {
  Badge,
  Modal,
  SectionHeader,
  StatCard,
} from '../../components/ui'
import { useGoals } from '../../context/GoalsContext'
import { formatDateTime, statusBadgeVariant } from '../../utils/helpers'

function ManagerDashboard() {
  const { teamSubmissions } = useGoals()
  const pending = teamSubmissions.filter((s) => s.status === 'pending').length
  const approved = teamSubmissions.filter((s) => s.status === 'approved').length

  return (
    <PageWrapper>
      <SectionHeader
        title="Manager Dashboard"
        description="Monitor team submissions, approvals, and performance."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Team Size" value={12} icon={<Users className="h-5 w-5" />} />
        <StatCard label="Pending Approvals" value={pending} icon={<Clock className="h-5 w-5" />} />
        <StatCard label="Approved" value={approved} icon={<CheckCircle className="h-5 w-5" />} />
        <StatCard label="Avg Team Score" value="0.81" icon={<CheckCircle className="h-5 w-5" />} trend="+3% QoQ" trendUp />
      </div>
      <section className="card p-6">
        <h3 className="mb-4 text-lg font-semibold">Recent Submissions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500">
                <th className="pb-3 font-mono text-xs uppercase">Employee</th>
                <th className="pb-3 font-mono text-xs uppercase">Submitted</th>
                <th className="pb-3 font-mono text-xs uppercase">Goals</th>
                <th className="pb-3 font-mono text-xs uppercase">Status</th>
                <th className="pb-3 font-mono text-xs uppercase">Action</th>
              </tr>
            </thead>
            <tbody>
              {teamSubmissions.map((s) => (
                <tr key={s.id} className="border-b border-slate-50">
                  <td className="py-4 font-medium">{s.employeeName}</td>
                  <td className="py-4 text-slate-500">{formatDateTime(s.submittedAt)}</td>
                  <td className="py-4 font-mono">{s.goalsCount}</td>
                  <td className="py-4">
                    <Badge variant={statusBadgeVariant(s.status)}>{s.status}</Badge>
                  </td>
                  <td className="py-4">
                    <Link to="/manager/team" className="text-brand-600 hover:underline">
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageWrapper>
  )
}

function ManagerTeam() {
  const { teamSubmissions, approveGoals, returnForRework } = useGoals()
  const [modalId, setModalId] = useState<string | null>(null)
  const [comment, setComment] = useState('')

  const selected = teamSubmissions.find((s) => s.id === modalId)

  return (
    <PageWrapper>
      <SectionHeader title="Team Approvals" description="Review and action employee goal submissions." />
      <div className="space-y-4">
        {teamSubmissions.map((s) => (
          <div key={s.id} className="card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h4 className="font-semibold text-slate-900">{s.employeeName}</h4>
              <p className="text-sm text-slate-500">{s.department} · {s.goalsCount} goals · {s.totalWeightage}% weight</p>
              {s.managerComment && (
                <p className="mt-2 text-sm text-amber-700">{s.managerComment}</p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={statusBadgeVariant(s.status)}>{s.status}</Badge>
              <button type="button" className="btn-primary text-sm" onClick={() => { setModalId(s.id); setComment('') }}>
                Review
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={!!modalId}
        onClose={() => setModalId(null)}
        title={`Review — ${selected?.employeeName}`}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                if (modalId && comment) {
                  returnForRework(modalId, comment)
                  setModalId(null)
                }
              }}
            >
              <RotateCcw className="mr-1 inline h-4 w-4" />
              Return for Rework
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                if (modalId) {
                  approveGoals(modalId, comment || undefined)
                  setModalId(null)
                }
              }}
            >
              Approve
            </button>
          </>
        }
      >
        <textarea
          className="input min-h-[100px]"
          placeholder="Manager comments (optional for approval, required for rework)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </Modal>
    </PageWrapper>
  )
}

function ManagerCheckIns() {
  return (
    <PageWrapper>
      <SectionHeader title="Team Check-ins" description="Schedule and track quarterly reviews." />
      <div className="card p-8 text-center text-slate-500">
        Team check-in calendar and 1:1 agendas will appear here.
      </div>
    </PageWrapper>
  )
}

function ManagerReports() {
  return (
    <PageWrapper>
      <SectionHeader title="Manager Reports" description="Export team performance summaries." />
      <div className="card p-8 text-center text-slate-500">
        Downloadable reports and heatmaps coming soon.
      </div>
    </PageWrapper>
  )
}

export default function ManagerRoutes() {
  return (
    <Routes>
      <Route index element={<ManagerDashboard />} />
      <Route path="team" element={<ManagerTeam />} />
      <Route path="checkins" element={<ManagerCheckIns />} />
      <Route path="reports" element={<ManagerReports />} />
    </Routes>
  )
}
