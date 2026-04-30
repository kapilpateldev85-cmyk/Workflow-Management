import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectTaskBoardState } from '../store/selectors'
import {
  closeModal,
  dismissActionError,
  endDragging,
  enterDropZone,
  initializeBoard,
  leaveDropZone,
  moveTask,
  openCreateModal,
  openEditModal,
  reloadBoard,
  startDragging,
  submitTask,
  updateDraftField,
} from '../store/slices/taskBoardSlice'
import { type Task, type TaskDraft, type TaskStatus } from '../types'

export function useTaskBoard() {
  const dispatch = useAppDispatch()
  const taskBoard = useAppSelector(selectTaskBoardState)
  const draggedTaskId = taskBoard.draggedTaskId

  useEffect(() => {
    void dispatch(initializeBoard())
  }, [dispatch])

  const updateDraft = <Key extends keyof TaskDraft>(field: Key, value: TaskDraft[Key]) => {
    dispatch(updateDraftField({ field, value }))
  }

  const dropTask = (status: TaskStatus) => {
    if (!draggedTaskId) {
      return
    }

    dispatch(endDragging())
    void dispatch(moveTask({ taskId: draggedTaskId, nextStatus: status }))
  }

  return {
    ...taskBoard,
    closeModal: () => dispatch(closeModal()),
    dismissActionError: () => dispatch(dismissActionError()),
    dropTask,
    endDragging: () => dispatch(endDragging()),
    enterDropZone: (status: TaskStatus) => dispatch(enterDropZone(status)),
    leaveDropZone: (status: TaskStatus) => dispatch(leaveDropZone(status)),
    moveTask: (taskId: string, nextStatus: TaskStatus) => dispatch(moveTask({ taskId, nextStatus })),
    openCreateModal: () => dispatch(openCreateModal()),
    openEditModal: (task: Task) => dispatch(openEditModal(task)),
    reloadBoard: (withReset = false) => dispatch(reloadBoard(withReset)),
    startDragging: (taskId: string) => dispatch(startDragging(taskId)),
    submitTask: () => dispatch(submitTask()),
    updateDraft,
  }
}
