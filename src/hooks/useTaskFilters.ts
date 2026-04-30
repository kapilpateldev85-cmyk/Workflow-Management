import { type TaskPriorityFilter } from '../constants/taskFilters'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectAssignees, selectTaskFiltersState, selectVisibleTasks } from '../store/selectors'
import { resetFilters, setAssigneeFilter, setPriorityFilter, setSearchQuery } from '../store/slices/taskFiltersSlice'

export function useTaskFilters() {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectTaskFiltersState)
  const visibleTasks = useAppSelector(selectVisibleTasks)
  const assignees = useAppSelector(selectAssignees)

  return {
    assigneeFilter: filters.assigneeFilter,
    assignees,
    deferredSearchQuery: filters.searchQuery,
    isFilterPending: false,
    priorityFilter: filters.priorityFilter,
    resetFilters: () => dispatch(resetFilters()),
    searchInput: filters.searchQuery,
    updateAssignee: (nextValue: string) => dispatch(setAssigneeFilter(nextValue)),
    updatePriority: (nextValue: TaskPriorityFilter) => dispatch(setPriorityFilter(nextValue)),
    updateSearch: (nextValue: string) => dispatch(setSearchQuery(nextValue)),
    visibleTasks,
  }
}
