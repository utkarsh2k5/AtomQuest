import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  AUDIT_LOG,
  INITIAL_GOALS,
  TEAM_SUBMISSIONS,
  type AuditEntry,
  type Goal,
  type TeamSubmission,
} from '../data/mockData'

interface GoalsContextValue {
  myGoals: Goal[]
  teamSubmissions: TeamSubmission[]
  auditLog: AuditEntry[]
  submitGoals: (goals: Goal[]) => void
  approveGoals: (submissionId: string, comment?: string) => void
  returnForRework: (submissionId: string, comment: string) => void
  logAchievement: (goalId: string, quarter: string, value: number) => void
  adminUnlockGoal: (cycle: string, department: string) => void
  updateGoals: (goals: Goal[]) => void
}

const GoalsContext = createContext<GoalsContextValue | null>(null)

export function GoalsProvider({ children }: { children: ReactNode }) {
  const [myGoals, setMyGoals] = useState<Goal[]>(INITIAL_GOALS)
  const [teamSubmissions, setTeamSubmissions] =
    useState<TeamSubmission[]>(TEAM_SUBMISSIONS)
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(AUDIT_LOG)

  const appendAudit = useCallback(
    (entry: Omit<AuditEntry, 'id' | 'timestamp'>) => {
      setAuditLog((prev) => [
        {
          ...entry,
          id: `a-${Date.now()}`,
          timestamp: new Date().toISOString(),
        },
        ...prev,
      ])
    },
    [],
  )

  const submitGoals = useCallback(
    (goals: Goal[]) => {
      setMyGoals(
        goals.map((g) => ({
          ...g,
          status: 'submitted' as const,
          approvalStatus: 'pending' as const,
        })),
      )
      appendAudit({
        actor: 'Alex Morgan',
        action: 'SUBMIT',
        entity: 'Goal Sheet',
        details: `Submitted ${goals.length} goals for review`,
      })
    },
    [appendAudit],
  )

  const approveGoals = useCallback(
    (submissionId: string, comment?: string) => {
      setTeamSubmissions((prev) =>
        prev.map((s) =>
          s.id === submissionId
            ? { ...s, status: 'approved' as const, managerComment: comment }
            : s,
        ),
      )
      appendAudit({
        actor: 'Sarah Chen',
        action: 'APPROVE',
        entity: `Submission ${submissionId}`,
        details: comment ?? 'Goals approved',
      })
    },
    [appendAudit],
  )

  const returnForRework = useCallback(
    (submissionId: string, comment: string) => {
      setTeamSubmissions((prev) =>
        prev.map((s) =>
          s.id === submissionId
            ? { ...s, status: 'rework' as const, managerComment: comment }
            : s,
        ),
      )
      appendAudit({
        actor: 'Sarah Chen',
        action: 'REWORK',
        entity: `Submission ${submissionId}`,
        details: comment,
      })
    },
    [appendAudit],
  )

  const logAchievement = useCallback(
    (goalId: string, quarter: string, value: number) => {
      setMyGoals((prev) =>
        prev.map((g) =>
          g.id === goalId
            ? { ...g, actuals: { ...g.actuals, [quarter]: value } }
            : g,
        ),
      )
      appendAudit({
        actor: 'Alex Morgan',
        action: 'UPDATE',
        entity: `Goal ${goalId}`,
        details: `Logged ${quarter} actual: ${value}`,
      })
    },
    [appendAudit],
  )

  const adminUnlockGoal = useCallback(
    (cycle: string, department: string) => {
      appendAudit({
        actor: 'James Wright',
        action: 'CYCLE_UNLOCK',
        entity: cycle,
        details: `Unlocked goal editing for ${department}`,
      })
    },
    [appendAudit],
  )

  const updateGoals = useCallback((goals: Goal[]) => {
    setMyGoals(goals)
  }, [])

  const value = useMemo(
    () => ({
      myGoals,
      teamSubmissions,
      auditLog,
      submitGoals,
      approveGoals,
      returnForRework,
      logAchievement,
      adminUnlockGoal,
      updateGoals,
    }),
    [
      myGoals,
      teamSubmissions,
      auditLog,
      submitGoals,
      approveGoals,
      returnForRework,
      logAchievement,
      adminUnlockGoal,
      updateGoals,
    ],
  )

  return (
    <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
  )
}

export function useGoals() {
  const ctx = useContext(GoalsContext)
  if (!ctx) throw new Error('useGoals must be used within GoalsProvider')
  return ctx
}
