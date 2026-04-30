export const STATUSES = ['Backlog', 'In Progress', 'In Review', 'Done'] as const
export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'] as const

export type TaskStatus = (typeof STATUSES)[number]
export type TaskPriority = (typeof PRIORITIES)[number]

export interface Task {
  id: string
  title: string
  description: string
  assignee: string
  priority: TaskPriority
  status: TaskStatus
  dueDate: string
  createdAt: string
}

export interface TaskDraft {
  title: string
  description: string
  assignee: string
  priority: TaskPriority
  status: TaskStatus
  dueDate: string
}
