import { motion } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PageWrapper } from '../../components/layout/Layout'
import { Badge, SectionHeader, WeightageBar } from '../../components/ui'
import { useGoals } from '../../context/GoalsContext'
import type { Goal, UomType } from '../../data/mockData'
import { THRUST_AREAS } from '../../data/mockData'
import {
  getTotalWeightage,
  validateGoalSheet,
} from '../../utils/helpers'

const emptyGoal = (): Goal => ({
  id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  employeeId: 'emp-001',
  thrustArea: 'Growth',
  title: '',
  description: '',
  uomType: 'percentage',
  target: 100,
  weightage: 10,
  status: 'draft',
  approvalStatus: 'pending',
  isShared: false,
  actuals: {},
})

export default function GoalSheet() {
  const { myGoals, updateGoals, submitGoals } = useGoals()
  const [goals, setGoals] = useState<Goal[]>(myGoals)
  const [errors, setErrors] = useState<string[]>([])

  useEffect(() => {
    setGoals(myGoals)
  }, [myGoals])

  const totalWeight = getTotalWeightage(goals)
  const validation = validateGoalSheet(goals)

  const updateGoal = (id: string, patch: Partial<Goal>) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)))
  }

  const addGoal = () => {
    if (goals.length >= 8) return
    setGoals((prev) => [...prev, emptyGoal()])
  }

  const removeGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id))
  }

  const handleSave = () => {
    const result = validateGoalSheet(goals)
    setErrors(result.errors)
    if (result.valid) updateGoals(goals)
  }

  const handleSubmit = () => {
    const result = validateGoalSheet(goals)
    setErrors(result.errors)
    if (result.valid) submitGoals(goals)
  }

  return (
    <PageWrapper>
      <SectionHeader
        title="Goal Sheet"
        description="Define up to 8 objectives. Each goal needs at least 10% weightage; total must equal 100%."
        action={
          <div className="flex gap-3">
            <button type="button" onClick={handleSave} className="btn-secondary">
              Save Draft
            </button>
            <button type="button" onClick={handleSubmit} className="btn-primary">
              Submit for Approval
            </button>
          </div>
        }
      />

      <div className="card p-6">
        <WeightageBar current={totalWeight} />
        {!validation.valid && errors.length > 0 && (
          <ul className="mt-4 space-y-1 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            {errors.map((e) => (
              <li key={e}>• {e}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-6">
        {goals.map((goal, index) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-slate-400">#{index + 1}</span>
                <Badge variant="info">{goal.thrustArea}</Badge>
              </div>
              <button
                type="button"
                onClick={() => removeGoal(goal.id)}
                className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                disabled={goals.length <= 1}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="label mb-2 block">Thrust Area</label>
                <select
                  className="input"
                  value={goal.thrustArea}
                  onChange={(e) => updateGoal(goal.id, { thrustArea: e.target.value })}
                >
                  {THRUST_AREAS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label mb-2 block">Unit of Measure</label>
                <select
                  className="input"
                  value={goal.uomType}
                  onChange={(e) =>
                    updateGoal(goal.id, { uomType: e.target.value as UomType })
                  }
                >
                  <option value="percentage">Percentage</option>
                  <option value="number">Number</option>
                  <option value="currency">Currency</option>
                  <option value="boolean">Boolean</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="label mb-2 block">Title</label>
                <input
                  className="input"
                  value={goal.title}
                  onChange={(e) => updateGoal(goal.id, { title: e.target.value })}
                  placeholder="Goal title"
                />
              </div>
              <div className="md:col-span-2">
                <label className="label mb-2 block">Description</label>
                <textarea
                  className="input min-h-[80px]"
                  value={goal.description}
                  onChange={(e) => updateGoal(goal.id, { description: e.target.value })}
                  placeholder="Measurable outcome description"
                />
              </div>
              <div>
                <label className="label mb-2 block">Target</label>
                <input
                  type="number"
                  className="input"
                  value={goal.target}
                  onChange={(e) =>
                    updateGoal(goal.id, { target: Number(e.target.value) })
                  }
                />
              </div>
              <div>
                <label className="label mb-2 block">Weightage (%)</label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  className="input"
                  value={goal.weightage}
                  onChange={(e) =>
                    updateGoal(goal.id, { weightage: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <label className="mt-4 flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={goal.isShared}
                onChange={(e) => updateGoal(goal.id, { isShared: e.target.checked })}
                className="rounded text-brand-600"
              />
              Share with manager and team
            </label>
          </motion.div>
        ))}
      </div>

      {goals.length < 8 && (
        <button
          type="button"
          onClick={addGoal}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-6 text-slate-500 transition-colors hover:border-brand-300 hover:text-brand-600"
        >
          <Plus className="h-5 w-5" />
          Add Goal
        </button>
      )}
    </PageWrapper>
  )
}
