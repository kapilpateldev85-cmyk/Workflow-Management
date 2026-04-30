import { useEffect } from 'react'
import {
  eyebrowClass,
  displayTitleClass,
  fieldGroupClass,
  fieldInputClass,
  fieldLabelClass,
  ghostButtonClass,
  glassPanelClass,
  inlineButtonClass,
  primaryButtonClass,
} from '../lib/uiClasses'
import { PRIORITIES, STATUSES, type TaskDraft } from '../types'

interface TaskModalProps {
  open: boolean
  mode: 'create' | 'edit'
  draft: TaskDraft
  isSaving: boolean
  onClose: () => void
  onSubmit: () => void
  onChange: <Key extends keyof TaskDraft>(field: Key, value: TaskDraft[Key]) => void
}

export function TaskModal({ open, mode, draft, isSaving, onClose, onSubmit, onChange }: TaskModalProps) {
  useEffect(() => {
    if (!open) {
      return
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 grid place-items-center bg-[rgba(53,35,22,0.3)] p-6" onClick={onClose}>
      <section
        className={`${glassPanelClass} w-full max-w-[760px] rounded-[28px] p-7`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className={eyebrowClass}>{mode === 'create' ? 'Create task' : 'Edit task'}</span>
            <h2 id="task-modal-title" className={displayTitleClass}>
              {mode === 'create' ? 'Add a new workflow item' : 'Refine the task details'}
            </h2>
          </div>
          <button className={inlineButtonClass} onClick={onClose}>
            Close
          </button>
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className={`${fieldGroupClass} md:col-span-2`}>
            <span className={fieldLabelClass}>Title</span>
            <input
              className={fieldInputClass}
              required
              value={draft.title}
              onChange={(event) => onChange('title', event.target.value)}
              placeholder="Task title"
            />
          </label>

          <label className={`${fieldGroupClass} md:col-span-2`}>
            <span className={fieldLabelClass}>Description</span>
            <textarea
              className={`${fieldInputClass} resize-y`}
              rows={4}
              value={draft.description}
              onChange={(event) => onChange('description', event.target.value)}
              placeholder="Add context, scope, or handoff notes"
            />
          </label>

          <label className={fieldGroupClass}>
            <span className={fieldLabelClass}>Assignee</span>
            <input
              className={fieldInputClass}
              required
              value={draft.assignee}
              onChange={(event) => onChange('assignee', event.target.value)}
              placeholder="Owner name"
            />
          </label>

          <label className={fieldGroupClass}>
            <span className={fieldLabelClass}>Due date</span>
            <input
              className={fieldInputClass}
              required
              type="date"
              value={draft.dueDate}
              onChange={(event) => onChange('dueDate', event.target.value)}
            />
          </label>

          <label className={fieldGroupClass}>
            <span className={fieldLabelClass}>Priority</span>
            <select
              className={fieldInputClass}
              value={draft.priority}
              onChange={(event) => onChange('priority', event.target.value as TaskDraft['priority'])}
            >
              {PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </label>

          <label className={fieldGroupClass}>
            <span className={fieldLabelClass}>Status</span>
            <select
              className={fieldInputClass}
              value={draft.status}
              onChange={(event) => onChange('status', event.target.value as TaskDraft['status'])}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <button className={ghostButtonClass} onClick={onClose} disabled={isSaving}>
            Cancel
          </button>
          <button className={primaryButtonClass} onClick={onSubmit} disabled={isSaving}>
            {isSaving ? 'Saving…' : mode === 'create' ? 'Create task' : 'Save changes'}
          </button>
        </div>
      </section>
    </div>
  )
}
