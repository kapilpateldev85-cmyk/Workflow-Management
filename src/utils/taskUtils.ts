import { ALL_ASSIGNEES, ALL_PRIORITIES, type TaskPriorityFilter } from '../constants/taskFilters'
import { type Task, type TaskDraft, type TaskPriority, type TaskStatus } from '../types'

const priorityWeight: Record<TaskPriority, number> = {
  Low: 0,
  Medium: 1,
  High: 2,
  Critical: 3,
}

export const formatTaskDate = (value: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(`${value}T00:00:00`))

export const isDueSoon = (value: string) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const dueDate = new Date(`${value}T00:00:00`)
  const distance = dueDate.getTime() - today.getTime()

  return distance >= 0 && distance <= 7 * 24 * 60 * 60 * 1000
}

export const createDraftFromTask = (task: Task): TaskDraft => ({
  title: task.title,
  description: task.description,
  assignee: task.assignee,
  priority: task.priority,
  status: task.status,
  dueDate: task.dueDate,
})

export const getFilteredTasks = (
  tasks: Task[],
  searchQuery: string,
  assigneeFilter: string,
  priorityFilter: TaskPriorityFilter,
) => {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  return tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(normalizedQuery)
    const matchesAssignee = assigneeFilter === ALL_ASSIGNEES || task.assignee === assigneeFilter
    const matchesPriority = priorityFilter === ALL_PRIORITIES || task.priority === priorityFilter

    return matchesSearch && matchesAssignee && matchesPriority
  })
}

export const getAssigneeOptions = (tasks: Task[]) =>
  Array.from(new Set(tasks.map((task) => task.assignee))).sort((left, right) => left.localeCompare(right))

export const getTasksForStatus = (tasks: Task[], status: TaskStatus) =>
  tasks
    .filter((task) => task.status === status)
    .sort((left, right) => {
      if (priorityWeight[right.priority] !== priorityWeight[left.priority]) {
        return priorityWeight[right.priority] - priorityWeight[left.priority]
      }

      return left.dueDate.localeCompare(right.dueDate)
    })

export const getTaskSummary = (tasks: Task[]) => ({
  totalCount: tasks.length,
  completedCount: tasks.filter((task) => task.status === 'Done').length,
  dueSoonCount: tasks.filter((task) => task.status !== 'Done' && isDueSoon(task.dueDate)).length,
  criticalCount: tasks.filter((task) => task.priority === 'Critical').length,
})
