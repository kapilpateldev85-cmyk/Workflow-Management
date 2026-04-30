import { fieldInputClass, inlineButtonClass, glassPanelClass } from '../lib/uiClasses'
import { STATUSES, type Task, type TaskStatus } from '../types'

interface TaskCardProps {
  task: Task
  formatDate: (value: string) => string
  onEdit: (task: Task) => void
  onMoveTask: (taskId: string, nextStatus: TaskStatus) => void
  onDragStart: (taskId: string) => void
  onDragEnd: () => void
}

export function TaskCard({ task, formatDate, onEdit, onMoveTask, onDragStart, onDragEnd }: TaskCardProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const dueDate = new Date(`${task.dueDate}T00:00:00`)
  const isOverdue = dueDate.getTime() < today.getTime() && task.status !== 'Done'
  const priorityClasses = {
    Critical: 'bg-[#f6d8d2] text-[#a63f32]',
    High: 'bg-[#fde4c7] text-[#9e511f]',
    Low: 'bg-[#e4f5e2] text-[#2f7140]',
    Medium: 'bg-[#f7edd5] text-[#8b6622]',
  }

  return (
    <article
      className={`${glassPanelClass} animate-rise-in rounded-[22px] p-[18px]`}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = 'move'
        onDragStart(task.id)
      }}
      onDragEnd={onDragEnd}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center justify-center rounded-full px-2.5 py-[7px] text-[0.74rem] font-bold uppercase tracking-[0.06em] ${priorityClasses[task.priority]}`}
        >
          {task.priority}
        </span>
        <button className={inlineButtonClass} onClick={() => onEdit(task)}>
          Edit
        </button>
      </div>

      <div>
        <h3 className="mb-2 mt-[14px] text-[1.05rem] text-[#24160d]">{task.title}</h3>
        <p className="m-0 min-h-16 text-[0.95rem] text-[#5e4636]">{task.description}</p>
      </div>

      <dl className="my-4 grid grid-cols-3 gap-2.5">
        <div className="flex flex-col gap-1.5">
          <dt className="text-[0.72rem] uppercase tracking-[0.08em] text-[#775e4a]">Assignee</dt>
          <dd className="m-0 font-semibold text-[#24160d]">{task.assignee}</dd>
        </div>
        <div className="flex flex-col gap-1.5">
          <dt className="text-[0.72rem] uppercase tracking-[0.08em] text-[#775e4a]">Due</dt>
          <dd className={`m-0 font-semibold ${isOverdue ? 'text-[#b8432f]' : 'text-[#24160d]'}`}>{formatDate(task.dueDate)}</dd>
        </div>
        <div className="flex flex-col gap-1.5">
          <dt className="text-[0.72rem] uppercase tracking-[0.08em] text-[#775e4a]">Created</dt>
          <dd className="m-0 font-semibold text-[#24160d]">{formatDate(task.createdAt.slice(0, 10))}</dd>
        </div>
      </dl>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-[#775e4a]">Move to</span>
        <select className={fieldInputClass} value={task.status} onChange={(event) => onMoveTask(task.id, event.target.value as TaskStatus)}>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
    </article>
  )
}
