import { TaskColumn } from './TaskColumn'
import { STATUSES, type Task, type TaskStatus } from '../types'
import { formatTaskDate, getTasksForStatus } from '../utils/taskUtils'

interface TaskBoardProps {
  dropTarget: TaskStatus | null
  tasks: Task[]
  onDragEnd: () => void
  onDragEnter: (status: TaskStatus) => void
  onDragLeave: (status: TaskStatus) => void
  onDragStart: (taskId: string) => void
  onDropTask: (status: TaskStatus) => void
  onEdit: (task: Task) => void
  onMoveTask: (taskId: string, nextStatus: TaskStatus) => void
}

export function TaskBoard({
  dropTarget,
  tasks,
  onDragEnd,
  onDragEnter,
  onDragLeave,
  onDragStart,
  onDropTask,
  onEdit,
  onMoveTask,
}: TaskBoardProps) {
  return (
    <section className="mt-6 grid grid-cols-1 gap-[18px] xl:grid-cols-4 md:grid-cols-2" aria-label="Task workflow board">
      {STATUSES.map((status) => (
        <TaskColumn
          key={status}
          status={status}
          tasks={getTasksForStatus(tasks, status)}
          isDropTarget={dropTarget === status}
          onDropTask={() => onDropTask(status)}
          onDragEnter={() => onDragEnter(status)}
          onDragLeave={() => onDragLeave(status)}
          onEdit={onEdit}
          onMoveTask={onMoveTask}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          formatDate={formatTaskDate}
        />
      ))}
    </section>
  )
}
