import { BoardEmptyState, BoardErrorState, BoardLoadingState } from './components/BoardState'
import { BoardSummary } from './components/BoardSummary'
import { TaskBoard } from './components/TaskBoard'
import { TaskModal } from './components/TaskModal'
import { TaskToolbar } from './components/TaskToolbar'
import { useTaskBoard } from './hooks/useTaskBoard'
import { useTaskFilters } from './hooks/useTaskFilters'
import { appShellClass, bodyCopyClass, displayTitleClass, eyebrowClass, glassPanelClass, primaryButtonClass } from './lib/uiClasses'

function App() {
  const taskBoard = useTaskBoard()
  const taskFilters = useTaskFilters()

  if (taskBoard.loading) {
    return (
      <BoardLoadingState
        title="Preparing your workflow canvas."
        description="Tasks, filters, and saved progress are being restored from local storage."
      />
    )
  }

  if (taskBoard.loadError) {
    return (
      <BoardErrorState
        message={taskBoard.loadError}
        onRetry={() => void taskBoard.reloadBoard(false)}
        onReset={() => void taskBoard.reloadBoard(true)}
      />
    )
  }

  return (
    <main className={appShellClass}>
      <section className={`${glassPanelClass} flex flex-col items-start justify-between gap-6 rounded-[28px] p-8 lg:flex-row`}>
        <div>
          <span className={eyebrowClass}>Workflow command center</span>
          <h1 className={displayTitleClass}>Keep work moving without losing the details.</h1>
          <p className={bodyCopyClass}>
            Search across tasks, filter by owner or urgency, edit in place, and drag cards between stages with
            persistence built in.
          </p>
        </div>
        <button className={primaryButtonClass} onClick={taskBoard.openCreateModal}>
          New task
        </button>
      </section>

      <BoardSummary tasks={taskBoard.tasks} />

      <TaskToolbar
        assigneeFilter={taskFilters.assigneeFilter}
        assignees={taskFilters.assignees}
        isFilterPending={taskFilters.isFilterPending}
        priorityFilter={taskFilters.priorityFilter}
        searchInput={taskFilters.searchInput}
        visibleTaskCount={taskFilters.visibleTasks.length}
        onAssigneeChange={taskFilters.updateAssignee}
        onClear={taskFilters.resetFilters}
        onPriorityChange={taskFilters.updatePriority}
        onSearchChange={taskFilters.updateSearch}
      />

      {taskBoard.actionError ? (
        <section
          className={`${glassPanelClass} mt-[18px] flex flex-col items-stretch justify-between gap-4 rounded-[20px] p-4 text-[#3c281c] sm:flex-row sm:items-center`}
          role="alert"
        >
          <div>
            <strong>Update failed.</strong> {taskBoard.actionError}
          </div>
          <button
            className="inline-flex items-center justify-center rounded-full border border-[rgba(96,66,41,0.12)] bg-white/75 px-4 py-3 font-bold text-[#2f1e14] transition duration-200 hover:-translate-y-0.5"
            onClick={taskBoard.dismissActionError}
          >
            Dismiss
          </button>
        </section>
      ) : null}

      {taskFilters.visibleTasks.length === 0 ? (
        <BoardEmptyState
          searchQuery={taskFilters.deferredSearchQuery}
          onCreateTask={taskBoard.openCreateModal}
          onResetFilters={taskFilters.resetFilters}
        />
      ) : (
        <TaskBoard
          dropTarget={taskBoard.dropTarget}
          tasks={taskFilters.visibleTasks}
          onDragEnd={taskBoard.endDragging}
          onDragEnter={taskBoard.enterDropZone}
          onDragLeave={taskBoard.leaveDropZone}
          onDragStart={taskBoard.startDragging}
          onDropTask={taskBoard.dropTask}
          onEdit={taskBoard.openEditModal}
          onMoveTask={(taskId, nextStatus) => void taskBoard.moveTask(taskId, nextStatus)}
        />
      )}

      <TaskModal
        open={taskBoard.isModalOpen}
        mode={taskBoard.editingTaskId ? 'edit' : 'create'}
        draft={taskBoard.draft}
        isSaving={taskBoard.isSaving}
        onClose={taskBoard.closeModal}
        onSubmit={() => void taskBoard.submitTask()}
        onChange={taskBoard.updateDraft}
      />
    </main>
  )
}

export default App
