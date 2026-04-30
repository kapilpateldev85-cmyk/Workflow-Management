import { type TaskPriority } from '../types'

export const ALL_ASSIGNEES = 'All assignees'
export const ALL_PRIORITIES = 'All priorities'

export type TaskPriorityFilter = typeof ALL_PRIORITIES | TaskPriority
