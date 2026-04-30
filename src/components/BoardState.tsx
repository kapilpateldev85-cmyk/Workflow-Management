import {
  appShellClass,
  bodyCopyClass,
  displayTitleClass,
  eyebrowClass,
  ghostButtonClass,
  glassPanelClass,
  primaryButtonClass,
} from '../lib/uiClasses'

interface BoardLoadingStateProps {
  description: string
  title: string
}

export function BoardLoadingState({ description, title }: BoardLoadingStateProps) {
  return (
    <main className={appShellClass}>
      <section className={`${glassPanelClass} max-w-[760px] rounded-[28px] p-7 text-left`}>
        <span className={eyebrowClass}>Loading board</span>
        <h1 className={displayTitleClass}>{title}</h1>
        <p className={bodyCopyClass}>{description}</p>
        <div className="mt-[22px] h-2 w-full overflow-hidden rounded-full bg-[#327ea629]" aria-hidden="true">
          <div className="h-full w-[30%] animate-loading-sweep rounded-full bg-gradient-to-r from-[#1d5c7f] to-[#f0a456]" />
        </div>
      </section>
    </main>
  )
}

interface BoardErrorStateProps {
  message: string
  onReset: () => void
  onRetry: () => void
}

export function BoardErrorState({ message, onReset, onRetry }: BoardErrorStateProps) {
  return (
    <main className={appShellClass}>
      <section
        className={`${glassPanelClass} max-w-[760px] rounded-[28px] border-[rgba(168,58,43,0.22)] p-7 text-left`}
      >
        <span className={eyebrowClass}>Board unavailable</span>
        <h1 className={displayTitleClass}>We hit a storage problem.</h1>
        <p className={bodyCopyClass}>{message}</p>
        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <button className={primaryButtonClass} onClick={onRetry}>
            Retry load
          </button>
          <button className={ghostButtonClass} onClick={onReset}>
            Reset demo data
          </button>
        </div>
      </section>
    </main>
  )
}

interface BoardEmptyStateProps {
  searchQuery: string
  onCreateTask: () => void
  onResetFilters: () => void
}

export function BoardEmptyState({ searchQuery, onCreateTask, onResetFilters }: BoardEmptyStateProps) {
  return (
    <section className={`${glassPanelClass} mt-6 max-w-[760px] rounded-[28px] p-7 text-left`}>
      <span className={eyebrowClass}>Nothing matches right now</span>
      <h2 className={displayTitleClass}>Try widening the filters or create a new task.</h2>
      <p className={bodyCopyClass}>
        We searched titles for <strong>{searchQuery || 'all tasks'}</strong> and applied the selected assignee and priority
        filters.
      </p>
      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <button className={primaryButtonClass} onClick={onCreateTask}>
          Add task
        </button>
        <button className={ghostButtonClass} onClick={onResetFilters}>
          Reset filters
        </button>
      </div>
    </section>
  )
}
