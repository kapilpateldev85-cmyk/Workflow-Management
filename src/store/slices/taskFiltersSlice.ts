import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { ALL_ASSIGNEES, ALL_PRIORITIES, type TaskPriorityFilter } from '../../constants/taskFilters'

export interface TaskFiltersState {
  assigneeFilter: string
  priorityFilter: TaskPriorityFilter
  searchQuery: string
}

const initialState: TaskFiltersState = {
  assigneeFilter: ALL_ASSIGNEES,
  priorityFilter: ALL_PRIORITIES,
  searchQuery: '',
}

const taskFiltersSlice = createSlice({
  name: 'taskFilters',
  initialState,
  reducers: {
    resetFilters(state) {
      state.assigneeFilter = ALL_ASSIGNEES
      state.priorityFilter = ALL_PRIORITIES
      state.searchQuery = ''
    },
    setAssigneeFilter(state, action: PayloadAction<string>) {
      state.assigneeFilter = action.payload
    },
    setPriorityFilter(state, action: PayloadAction<TaskPriorityFilter>) {
      state.priorityFilter = action.payload
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
  },
})

export const { resetFilters, setAssigneeFilter, setPriorityFilter, setSearchQuery } = taskFiltersSlice.actions

export default taskFiltersSlice.reducer
