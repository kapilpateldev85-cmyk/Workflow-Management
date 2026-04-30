import { createSelector } from '@reduxjs/toolkit'
import { getAssigneeOptions, getFilteredTasks } from '../utils/taskUtils'
import type { RootState } from './store'

export const selectTaskBoardState = (state: RootState) => state.taskBoard
export const selectTaskFiltersState = (state: RootState) => state.taskFilters
export const selectTasks = (state: RootState) => state.taskBoard.tasks

export const selectAssignees = createSelector([selectTasks], (tasks) => getAssigneeOptions(tasks))

export const selectVisibleTasks = createSelector([selectTasks, selectTaskFiltersState], (tasks, filters) =>
  getFilteredTasks(tasks, filters.searchQuery, filters.assigneeFilter, filters.priorityFilter),
)
