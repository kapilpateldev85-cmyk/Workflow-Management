import { seedTasks } from '../data/seedTasks'
import { type Task } from '../types'

const STORAGE_KEY = 'workflow-command-center.tasks'

const wait = (duration = 350) => new Promise((resolve) => window.setTimeout(resolve, duration))

const cloneTasks = (tasks: Task[]) => tasks.map((task) => ({ ...task }))

const isTaskRecord = (value: unknown): value is Task => {
  if (!value || typeof value !== 'object') {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.description === 'string' &&
    typeof task.assignee === 'string' &&
    typeof task.priority === 'string' &&
    typeof task.status === 'string' &&
    typeof task.dueDate === 'string' &&
    typeof task.createdAt === 'string'
  )
}

const readRawStorage = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    throw new Error('Local storage is unavailable in this browser session.')
  }
}

const writeRawStorage = (tasks: Task[]) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    throw new Error('Tasks could not be saved to local storage.')
  }
}

export const loadTasks = async () => {
  await wait(650)

  const storedValue = readRawStorage()

  if (!storedValue) {
    const initialTasks = cloneTasks(seedTasks)
    writeRawStorage(initialTasks)
    return initialTasks
  }

  let parsedValue: unknown

  try {
    parsedValue = JSON.parse(storedValue)
  } catch {
    throw new Error('Saved tasks are corrupted. Reset the demo data to continue.')
  }

  if (!Array.isArray(parsedValue) || !parsedValue.every(isTaskRecord)) {
    throw new Error('Saved tasks are in an unexpected format. Reset the demo data to continue.')
  }

  return cloneTasks(parsedValue)
}

export const persistTasks = async (tasks: Task[]) => {
  await wait(250)
  const clonedTasks = cloneTasks(tasks)
  writeRawStorage(clonedTasks)
  return clonedTasks
}

export const resetTasks = async () => {
  const initialTasks = cloneTasks(seedTasks)
  await wait(250)
  writeRawStorage(initialTasks)
  return initialTasks
}
