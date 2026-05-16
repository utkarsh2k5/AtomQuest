import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn, progressBadgeVariant } from '../../utils/helpers'

type BadgeVariant = 'success' | 'warning' | 'info' | 'danger' | 'neutral'

const badgeClass: Record<BadgeVariant, string> = {
  success: 'badge-success',
  warning: 'badge-warning',
  info: 'badge-info',
  danger: 'badge-danger',
  neutral: 'badge-neutral',
}

interface StatCardProps {
  label: string
  value: string | number
  icon: ReactNode
  trend?: string
  trendUp?: boolean
  className?: string
}

export function StatCard({
  label,
  value,
  icon,
  trend,
  trendUp,
  className,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('card flex flex-col gap-2 p-6 hover-lift', className)}
    >
      <div className="flex items-start justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <span className="text-slate-400">{icon}</span>
      </div>
      <div className="font-sans text-3xl font-semibold text-slate-900">
        {value}
      </div>
      {trend && (
        <p
          className={cn(
            'font-mono text-sm',
            trendUp ? 'text-emerald-600' : 'text-amber-600',
          )}
        >
          {trend}
        </p>
      )}
    </motion.div>
  )
}

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span className={cn(badgeClass[variant], className)}>{children}</span>
  )
}

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}

export function Modal({ open, onClose, title, children, footer }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            className="card w-full max-w-lg p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="text-slate-600">{children}</div>
            {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

interface WeightageBarProps {
  current: number
  target?: number
  showLabel?: boolean
}

export function WeightageBar({
  current,
  target = 100,
  showLabel = true,
}: WeightageBarProps) {
  const pct = Math.min(100, (current / target) * 100)
  const isValid = current === target
  return (
    <div className="space-y-2">
      {showLabel && (
        <div className="flex justify-between font-mono text-xs text-slate-500">
          <span>Weightage allocated</span>
          <span className={isValid ? 'text-emerald-600' : 'text-amber-600'}>
            {current}% / {target}%
          </span>
        </div>
      )}
      <motion.div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
          className={cn(
            'h-full rounded-full',
            isValid ? 'bg-brand-600' : 'bg-amber-500',
          )}
        />
      </motion.div>
    </div>
  )
}

interface EmptyStateProps {
  icon: ReactNode
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-8 py-16 text-center">
      <div className="mb-4 text-brand-500">{icon}</div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

interface SectionHeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
      {action}
    </div>
  )
}

interface AvatarProps {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

const avatarSizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-12 w-12' }

export function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return src ? (
    <img
      src={src}
      alt={name}
      className={cn('rounded-full border border-slate-200 object-cover', avatarSizes[size])}
    />
  ) : (
    <div
      className={cn(
        'flex items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700',
        avatarSizes[size],
      )}
    >
      {initials}
    </div>
  )
}

interface ProgressBarProps {
  value: number
  variant?: 'success' | 'warning' | 'danger' | 'brand'
}

export function ProgressBar({ value, variant = 'brand' }: ProgressBarProps) {
  const colors = {
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    brand: 'bg-brand-600',
  }
  return (
    <motion.div className="h-2 overflow-hidden rounded-full bg-slate-100">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, value)}%` }}
        transition={{ duration: 0.6 }}
        className={cn('h-full rounded-full', colors[variant])}
      />
    </motion.div>
  )
}

export function GoalProgressBadge({ progress }: { progress: number }) {
  return (
    <Badge variant={progressBadgeVariant(progress)}>
      {progress >= 70 ? 'ON TRACK' : progress >= 40 ? 'AT RISK' : 'OFF TRACK'}
    </Badge>
  )
}
