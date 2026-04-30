import { ALL_ASSIGNEES, ALL_PRIORITIES, type TaskPriorityFilter } from '../constants/taskFilters'
import { fieldGroupClass, fieldInputClass, fieldLabelClass, ghostButtonClass, glassPanelClass } from '../lib/uiClasses'
import { PRIORITIES } from '../types'

interface TaskToolbarProps {
  assigneeFilter: string
  assignees: string[]
  isFilterPending: boolean
  priorityFilter: TaskPriorityFilter
  searchInput: string
  visibleTaskCount: number
  onAssigneeChange: (value: string) => void
  onClear: () => void
  onPriorityChange: (value: TaskPriorityFilter) => void
  onSearchChange: (value: string) => void
}

export function TaskToolbar({
  assigneeFilter,
  assignees,
  isFilterPending,
  priorityFilter,
  searchInput,
  visibleTaskCount,
  onAssigneeChange,
  onClear,
  onPriorityChange,
  onSearchChange,
}: TaskToolbarProps) {
  return (
    <section
      className={`${glassPanelClass} mt-[22px] grid grid-cols-1 items-end gap-4 rounded-[24px] p-[22px] md:grid-cols-2 xl:grid-cols-[minmax(240px,1.4fr)_minmax(180px,0.7fr)_minmax(180px,0.7fr)_auto]`}
      aria-label="Search and filters"
    >
      <label className={`${fieldGroupClass} min-w-0`}>
        <span className={fieldLabelClass}>Search title</span>
        <input
          className={fieldInputClass}
          type="search"
          placeholder="Search here"
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label className={fieldGroupClass}>
        <span className={fieldLabelClass}>Assignee</span>
        <select className={fieldInputClass} value={assigneeFilter} onChange={(event) => onAssigneeChange(event.target.value)}>
          <option>{ALL_ASSIGNEES}</option>
          {assignees.map((assignee) => (
            <option key={assignee}>{assignee}</option>
          ))}
        </select>
      </label>

      <label className={fieldGroupClass}>
        <span className={fieldLabelClass}>Priority</span>
        <select
          className={fieldInputClass}
          value={priorityFilter}
          onChange={(event) => onPriorityChange(event.target.value as TaskPriorityFilter)}
        >
          <option>{ALL_PRIORITIES}</option>
          {PRIORITIES.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </select>
      </label>

      <div className="flex flex-col items-start gap-2.5 xl:items-end">
        <button className={ghostButtonClass} onClick={onClear}>
          Clear filters
        </button>
        <span className="text-sm text-[#775e4a]" role="status">
          {isFilterPending ? 'Refreshing view…' : `${visibleTaskCount} task${visibleTaskCount === 1 ? '' : 's'} shown`}
        </span>
      </div>
    </section>
  )
}
