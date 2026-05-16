import type { ApprovalStatus, Goal, GoalStatus } from '../data/mockData'

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function calculateProgress(goal: Goal, quarter = 'Q3'): number {
  const actual = goal.actuals[quarter] ?? 0
  if (goal.uomType === 'percentage' || goal.uomType === 'number') {
    return Math.min(100, Math.round((actual / goal.target) * 100))
  }
  return actual >= goal.target ? 100 : 0
}

export function calculateWeightedScore(goals: Goal[], quarter = 'Q3'): number {
  if (goals.length === 0) return 0
  const totalWeight = goals.reduce((sum, g) => sum + g.weightage, 0)
  if (totalWeight === 0) return 0
  const weighted = goals.reduce((sum, g) => {
    const progress = calculateProgress(g, quarter) / 100
    return sum + progress * g.weightage
  }, 0)
  return Math.round((weighted / totalWeight) * 100) / 100
}

export function getTotalWeightage(goals: Pick<Goal, 'weightage'>[]): number {
  return goals.reduce((sum, g) => sum + g.weightage, 0)
}

export function validateGoalSheet(goals: Pick<Goal, 'weightage'>[]): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []
  if (goals.length > 8) errors.push('Maximum 8 goals allowed.')
  if (goals.length === 0) errors.push('Add at least one goal.')
  goals.forEach((g, i) => {
    if (g.weightage < 10) errors.push(`Goal ${i + 1}: minimum weightage is 10%.`)
  })
  const total = getTotalWeightage(goals)
  if (total !== 100) errors.push(`Total weightage must equal 100% (currently ${total}%).`)
  return { valid: errors.length === 0, errors }
}

export function statusBadgeVariant(
  status: GoalStatus | ApprovalStatus,
): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  switch (status) {
    case 'approved':
    case 'completed':
      return 'success'
    case 'pending':
    case 'draft':
    case 'submitted':
      return 'info'
    case 'rework':
    case 'in_progress':
      return 'warning'
    case 'rejected':
      return 'danger'
    default:
      return 'neutral'
  }
}

export function progressStatusLabel(progress: number): string {
  if (progress >= 70) return 'ON TRACK'
  if (progress >= 40) return 'AT RISK'
  return 'OFF TRACK'
}

export function progressBadgeVariant(
  progress: number,
): 'success' | 'warning' | 'danger' {
  if (progress >= 70) return 'success'
  if (progress >= 40) return 'warning'
  return 'danger'
}

export function roleDashboardPath(role: string): string {
  switch (role) {
    case 'manager':
      return '/manager'
    case 'admin':
      return '/admin'
    default:
      return '/employee'
  }
}

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
