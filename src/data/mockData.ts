export type UserRole = 'employee' | 'manager' | 'admin'

export type GoalStatus = 'draft' | 'submitted' | 'approved' | 'in_progress' | 'completed'
export type ApprovalStatus = 'pending' | 'approved' | 'rework' | 'rejected'
export type UomType = 'percentage' | 'number' | 'currency' | 'boolean'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  department: string
  avatar?: string
}

export interface Goal {
  id: string
  employeeId: string
  thrustArea: string
  title: string
  description: string
  uomType: UomType
  target: number
  weightage: number
  status: GoalStatus
  approvalStatus: ApprovalStatus
  isShared: boolean
  actuals: Record<string, number>
}

export interface TeamSubmission {
  id: string
  employeeId: string
  employeeName: string
  department: string
  submittedAt: string
  status: ApprovalStatus
  goalsCount: number
  totalWeightage: number
  managerComment?: string
}

export interface AuditEntry {
  id: string
  timestamp: string
  actor: string
  action: string
  entity: string
  details: string
}

export interface CheckIn {
  id: string
  employeeId: string
  quarter: string
  date: string
  type: string
  score: number
  status: 'scheduled' | 'completed' | 'overdue'
  managerComment?: string
}

export const MOCK_USERS: Record<UserRole, User> = {
  employee: {
    id: 'emp-001',
    name: 'Alex Morgan',
    email: 'alex.morgan@atomquest.io',
    role: 'employee',
    department: 'Product Engineering',
    avatar:
      'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  manager: {
    id: 'mgr-001',
    name: 'Sarah Chen',
    email: 'sarah.chen@atomquest.io',
    role: 'manager',
    department: 'Product Engineering',
    avatar:
      'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  admin: {
    id: 'adm-001',
    name: 'James Wright',
    email: 'james.wright@atomquest.io',
    role: 'admin',
    department: 'People Operations',
    avatar:
      'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  },
}

export const INITIAL_GOALS: Goal[] = [
  {
    id: 'g1',
    employeeId: 'emp-001',
    thrustArea: 'Growth',
    title: 'Launch Q3 Marketing Campaign',
    description: 'Increase enterprise lead generation by 25%',
    uomType: 'percentage',
    target: 100,
    weightage: 30,
    status: 'in_progress',
    approvalStatus: 'approved',
    isShared: true,
    actuals: { Q1: 45, Q2: 65, Q3: 65 },
  },
  {
    id: 'g2',
    employeeId: 'emp-001',
    thrustArea: 'Operations',
    title: 'Migrate to New CRM Platform',
    description: 'Complete data migration and user training',
    uomType: 'percentage',
    target: 100,
    weightage: 25,
    status: 'in_progress',
    approvalStatus: 'approved',
    isShared: false,
    actuals: { Q1: 20, Q2: 35, Q3: 40 },
  },
  {
    id: 'g3',
    employeeId: 'emp-001',
    thrustArea: 'Talent',
    title: 'Hire 5 Senior Engineers',
    description: 'Fill open headcount for platform team',
    uomType: 'number',
    target: 5,
    weightage: 20,
    status: 'in_progress',
    approvalStatus: 'approved',
    isShared: true,
    actuals: { Q1: 1, Q2: 2, Q3: 2 },
  },
  {
    id: 'g4',
    employeeId: 'emp-001',
    thrustArea: 'Quality',
    title: 'Reduce Production Incidents',
    description: 'Decrease P1 incidents by 40% vs Q2',
    uomType: 'percentage',
    target: 40,
    weightage: 25,
    status: 'in_progress',
    approvalStatus: 'approved',
    isShared: false,
    actuals: { Q1: 10, Q2: 22, Q3: 28 },
  },
]

export const TEAM_SUBMISSIONS: TeamSubmission[] = [
  {
    id: 'sub-1',
    employeeId: 'emp-002',
    employeeName: 'Jordan Lee',
    department: 'Product Engineering',
    submittedAt: '2026-05-14T10:30:00Z',
    status: 'pending',
    goalsCount: 6,
    totalWeightage: 100,
  },
  {
    id: 'sub-2',
    employeeId: 'emp-003',
    employeeName: 'Morgan Taylor',
    department: 'Product Engineering',
    submittedAt: '2026-05-13T14:20:00Z',
    status: 'rework',
    goalsCount: 5,
    totalWeightage: 95,
    managerComment: 'Please rebalance weightage to total 100%.',
  },
  {
    id: 'sub-3',
    employeeId: 'emp-004',
    employeeName: 'Casey Rivera',
    department: 'Design',
    submittedAt: '2026-05-12T09:15:00Z',
    status: 'approved',
    goalsCount: 7,
    totalWeightage: 100,
  },
]

export const AUDIT_LOG: AuditEntry[] = [
  {
    id: 'a1',
    timestamp: '2026-05-16T07:22:00Z',
    actor: 'James Wright',
    action: 'CYCLE_UNLOCK',
    entity: 'Q3-2026',
    details: 'Unlocked goal editing for Product Engineering',
  },
  {
    id: 'a2',
    timestamp: '2026-05-15T16:45:00Z',
    actor: 'Sarah Chen',
    action: 'APPROVE',
    entity: 'Submission sub-3',
    details: 'Approved goal sheet for Casey Rivera',
  },
  {
    id: 'a3',
    timestamp: '2026-05-15T11:30:00Z',
    actor: 'Jordan Lee',
    action: 'SUBMIT',
    entity: 'Goal Sheet',
    details: 'Submitted Q3 goals for manager review',
  },
  {
    id: 'a4',
    timestamp: '2026-05-14T09:00:00Z',
    actor: 'Alex Morgan',
    action: 'UPDATE',
    entity: 'Goal g1',
    details: 'Updated actuals for Q3 check-in',
  },
]

export const CHECK_INS: CheckIn[] = [
  {
    id: 'c1',
    employeeId: 'emp-001',
    quarter: 'Q3',
    date: '2026-08-15',
    type: 'Mid-Quarter Review',
    score: 0.82,
    status: 'scheduled',
    managerComment: 'Strong momentum on growth objectives.',
  },
  {
    id: 'c2',
    employeeId: 'emp-001',
    quarter: 'Q3',
    date: '2026-09-10',
    type: 'Peer Feedback Due',
    score: 0,
    status: 'scheduled',
  },
  {
    id: 'c3',
    employeeId: 'emp-001',
    quarter: 'Q3',
    date: '2026-09-30',
    type: 'Q3 Final Assessment',
    score: 0,
    status: 'scheduled',
  },
  {
    id: 'c4',
    employeeId: 'emp-001',
    quarter: 'Q2',
    date: '2026-06-28',
    type: 'Quarterly Review',
    score: 0.78,
    status: 'completed',
    managerComment: 'Exceeded expectations on quality metrics.',
  },
]

export const ANALYTICS_DATA = {
  qoqTrend: [
    { quarter: 'Q1', score: 0.72, completion: 68 },
    { quarter: 'Q2', score: 0.78, completion: 74 },
    { quarter: 'Q3', score: 0.82, completion: 81 },
    { quarter: 'Q4', score: 0.85, completion: 86 },
  ],
  departmentPerformance: [
    { name: 'Engineering', score: 0.84, goals: 156 },
    { name: 'Design', score: 0.79, goals: 42 },
    { name: 'Sales', score: 0.76, goals: 88 },
    { name: 'Marketing', score: 0.81, goals: 64 },
    { name: 'Operations', score: 0.77, goals: 52 },
  ],
  thrustAreas: [
    { name: 'Growth', value: 32 },
    { name: 'Operations', value: 24 },
    { name: 'Talent', value: 18 },
    { name: 'Quality', value: 16 },
    { name: 'Innovation', value: 10 },
  ],
  completionRate: [
    { month: 'Jan', rate: 62 },
    { month: 'Feb', rate: 68 },
    { month: 'Mar', rate: 71 },
    { month: 'Apr', rate: 74 },
    { month: 'May', rate: 81 },
    { month: 'Jun', rate: 85 },
  ],
}

export const THRUST_AREAS = [
  'Growth',
  'Operations',
  'Talent',
  'Quality',
  'Innovation',
  'Customer Success',
]
