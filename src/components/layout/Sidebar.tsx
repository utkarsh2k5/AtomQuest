import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  Calendar,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  Target,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import type { UserRole } from '../../data/mockData'
import { Avatar } from '../ui'
import { cn } from '../../utils/helpers'

interface NavItem {
  to: string
  label: string
  icon: React.ReactNode
}

const navByRole: Record<UserRole, NavItem[]> = {
  employee: [
    { to: '/employee', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
    { to: '/employee/goals', label: 'Goal Sheet', icon: <Target className="h-5 w-5" /> },
    { to: '/employee/checkins', label: 'Check-ins', icon: <Calendar className="h-5 w-5" /> },
  ],
  manager: [
    { to: '/manager', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
    { to: '/manager/team', label: 'Team', icon: <Users className="h-5 w-5" /> },
    { to: '/manager/checkins', label: 'Check-ins', icon: <Calendar className="h-5 w-5" /> },
    { to: '/manager/reports', label: 'Reports', icon: <FileText className="h-5 w-5" /> },
  ],
  admin: [
    { to: '/admin', label: 'Overview', icon: <LayoutDashboard className="h-5 w-5" /> },
    { to: '/admin/cycles', label: 'Cycles', icon: <ClipboardList className="h-5 w-5" /> },
    { to: '/admin/users', label: 'Users', icon: <Users className="h-5 w-5" /> },
    { to: '/admin/audit', label: 'Audit Trail', icon: <Shield className="h-5 w-5" /> },
    { to: '/admin/reports', label: 'Reports', icon: <FileText className="h-5 w-5" /> },
  ],
}

interface SidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const { user, logout } = useAuth()
  if (!user) return null

  const items = navByRole[user.role]
  const analyticsLink = { to: '/analytics', label: 'Analytics', icon: <BarChart3 className="h-5 w-5" /> }

  const content = (
    <aside className="flex h-full w-[280px] flex-col bg-sidebar py-8 text-white shadow-2xl">
      <div className="mb-8 flex items-center justify-between px-6">
        <div>
          <h1 className="text-xl font-bold">AtomQuest</h1>
          <p className="text-sm text-white/60">Goal Portal</p>
        </div>
        <button
          type="button"
          className="rounded-lg p-1 text-white/60 hover:bg-white/10 lg:hidden"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {user.role === 'employee' && (
        <div className="mb-6 px-4">
          <NavLink
            to="/employee/goals"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 font-mono text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <Target className="h-4 w-4" />
            New Objective
          </NavLink>
        </div>
      )}

      <nav className="flex flex-1 flex-col gap-1 px-4">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to.split('/').length <= 2}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 font-mono text-sm transition-all',
                isActive
                  ? 'border-l-4 border-brand-500 bg-white/10 text-white'
                  : 'text-white/60 hover:bg-white/5 hover:text-white',
              )
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
        {(user.role === 'manager' || user.role === 'admin') && (
          <NavLink
            to={analyticsLink.to}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'mt-2 flex items-center gap-3 rounded-xl px-4 py-3 font-mono text-sm transition-all',
                isActive
                  ? 'border-l-4 border-brand-500 bg-white/10 text-white'
                  : 'text-white/60 hover:bg-white/5 hover:text-white',
              )
            }
          >
            {analyticsLink.icon}
            {analyticsLink.label}
          </NavLink>
        )}
      </nav>

      <div className="mt-auto border-t border-white/10 px-4 pt-6">
        <NavLink
          to={user.role === 'employee' ? '/employee/goals' : `/${user.role}`}
          className="mb-4 flex items-center gap-3 rounded-xl px-4 py-3 text-white/60 hover:bg-white/5 hover:text-white"
        >
          <Settings className="h-5 w-5" />
          <span className="font-mono text-sm">Settings</span>
        </NavLink>
        <div className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
          <Avatar name={user.name} src={user.avatar} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs capitalize text-white/50">{user.role}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  )

  return (
    <>
      <div className="hidden lg:block">{content}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
          <div className="relative h-full w-[280px]">{content}</div>
        </div>
      )}
    </>
  )
}
