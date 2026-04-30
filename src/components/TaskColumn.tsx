import { glassPanelClass, sectionTitleClass, subtleTextClass } from '../lib/uiClasses'
import { TaskCard } from './TaskCard'
import { type Task, type TaskStatus } from '../types'

interface TaskColumnProps {
  status: TaskStatus
  tasks: Task[]
  isDropTarget: boolean
  onDropTask: () => void
  onDragEnter: () => void
  onDragLeave: () => void
  onEdit: (task: Task) => void
  onMoveTask: (taskId: string, nextStatus: TaskStatus) => void
  onDragStart: (taskId: string) => void
  onDragEnd: () => void
  formatDate: (value: string) => string
}

export function TaskColumn({
  status,
  tasks,
  isDropTarget,
  onDropTask,
  onDragEnter,
  onDragLeave,
  onEdit,
  onMoveTask,
  onDragStart,
  onDragEnd,
  formatDate,
}: TaskColumnProps) {
  return (
    <section
      className={`${glassPanelClass} flex min-h-[480px] flex-col rounded-[24px] p-[18px] transition duration-200 ${
        isDropTarget ? 'translate-y-[-4px] border-[rgba(157,91,44,0.45)] shadow-[0_24px_60px_rgba(104,74,52,0.18)]' : ''
      }`}
      onDragOver={(event) => event.preventDefault()}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={(event) => {
        event.preventDefault()
        onDropTask()
      }}
    >
      <header className="mb-[14px]">
        <div>
          <span className={sectionTitleClass}>{status}</span>
          <p className={`mt-1.5 ${subtleTextClass}`}>
            {tasks.length === 0 ? 'No tasks in this stage' : `${tasks.length} task${tasks.length === 1 ? '' : 's'}`}
          </p>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-[14px]">
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-[28px] border border-dashed border-[rgba(121,89,63,0.24)] bg-[rgba(255,248,240,0.55)] p-7">
            <p className="m-0 max-w-[20ch] text-center text-[#7a604b]">
              Drop a task here or use the quick move menu to update its stage.
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              formatDate={formatDate}
              onEdit={onEdit}
              onMoveTask={onMoveTask}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </div>
    </section>
  )
}
