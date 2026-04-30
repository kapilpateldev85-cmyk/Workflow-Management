import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { seedTaskDraft } from '../../data/seedTasks'
import { loadTasks, persistTasks, resetTasks } from '../../lib/taskApi'
import { type Task, type TaskDraft, type TaskStatus } from '../../types'
import { createDraftFromTask } from '../../utils/taskUtils'
import type { RootState } from '../store'

const LOAD_ERROR_MESSAGE = 'The board could not be loaded.'
const SAVE_ERROR_MESSAGE = 'The board could not be updated.'
const VALIDATION_ERROR_MESSAGE = 'Title, assignee, and due date are required before saving a task.'

export interface TaskBoardState {
  actionError: string
  draft: TaskDraft
  draggedTaskId: string | null
  dropTarget: TaskStatus | null
  editingTaskId: string | null
  isModalOpen: boolean
  isSaving: boolean
  loadError: string
  loading: boolean
  tasks: Task[]
}

const initialState: TaskBoardState = {
  actionError: '',
  draft: seedTaskDraft(),
  draggedTaskId: null,
  dropTarget: null,
  editingTaskId: null,
  isModalOpen: false,
  isSaving: false,
  loadError: '',
  loading: true,
  tasks: [],
}

export const initializeBoard = createAsyncThunk<Task[], void, { rejectValue: string }>(
  'taskBoard/initializeBoard',
  async (_, { rejectWithValue }) => {
    try {
      return await loadTasks()
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : LOAD_ERROR_MESSAGE)
    }
  },
)

export const reloadBoard = createAsyncThunk<Task[], boolean | undefined, { rejectValue: string }>(
  'taskBoard/reloadBoard',
  async (withReset = false, { rejectWithValue }) => {
    try {
      return withReset ? await resetTasks() : await loadTasks()
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : LOAD_ERROR_MESSAGE)
    }
  },
)

export const submitTask = createAsyncThunk<Task[], void, { state: RootState; rejectValue: string }>(
  'taskBoard/submitTask',
  async (_, { getState, rejectWithValue }) => {
    const {
      taskBoard: { draft, editingTaskId, tasks },
    } = getState()

    const title = draft.title.trim()
    const assignee = draft.assignee.trim()
    const description = draft.description.trim()

    if (!title || !assignee || !draft.dueDate) {
      return rejectWithValue(VALIDATION_ERROR_MESSAGE)
    }

    const baseTask = {
      assignee,
      description,
      dueDate: draft.dueDate,
      priority: draft.priority,
      status: draft.status,
      title,
    }

    const nextTasks = editingTaskId
      ? tasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                ...baseTask,
              }
            : task,
        )
      : [
          {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...baseTask,
          },
          ...tasks,
        ]

    try {
      return await persistTasks(nextTasks)
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : SAVE_ERROR_MESSAGE)
    }
  },
)

export const moveTask = createAsyncThunk<
  Task[],
  { nextStatus: TaskStatus; taskId: string },
  { state: RootState; rejectValue: string }
>('taskBoard/moveTask', async ({ nextStatus, taskId }, { getState, rejectWithValue }) => {
  const {
    taskBoard: { tasks },
  } = getState()

  const currentTask = tasks.find((task) => task.id === taskId)

  if (!currentTask || currentTask.status === nextStatus) {
    return tasks
  }

  const nextTasks = tasks.map((task) =>
    task.id === taskId
      ? {
          ...task,
          status: nextStatus,
        }
      : task,
  )

  try {
    return await persistTasks(nextTasks)
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : SAVE_ERROR_MESSAGE)
  }
})

const taskBoardSlice = createSlice({
  name: 'taskBoard',
  initialState,
  reducers: {
    closeModal(state) {
      if (state.isSaving) {
        return
      }

      state.draft = seedTaskDraft()
      state.editingTaskId = null
      state.isModalOpen = false
    },
    dismissActionError(state) {
      state.actionError = ''
    },
    endDragging(state) {
      state.draggedTaskId = null
      state.dropTarget = null
    },
    enterDropZone(state, action: PayloadAction<TaskStatus>) {
      state.dropTarget = action.payload
    },
    leaveDropZone(state, action: PayloadAction<TaskStatus>) {
      if (state.dropTarget === action.payload) {
        state.dropTarget = null
      }
    },
    openCreateModal(state) {
      state.draft = seedTaskDraft()
      state.editingTaskId = null
      state.isModalOpen = true
    },
    openEditModal(state, action: PayloadAction<Task>) {
      state.draft = createDraftFromTask(action.payload)
      state.editingTaskId = action.payload.id
      state.isModalOpen = true
    },
    startDragging(state, action: PayloadAction<string>) {
      state.draggedTaskId = action.payload
    },
    updateDraftField<Key extends keyof TaskDraft>(
      state: TaskBoardState,
      action: PayloadAction<{ field: Key; value: TaskDraft[Key] }>,
    ) {
      state.draft[action.payload.field] = action.payload.value
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeBoard.pending, (state) => {
        state.loadError = ''
        state.loading = true
      })
      .addCase(initializeBoard.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = action.payload
      })
      .addCase(initializeBoard.rejected, (state, action) => {
        state.loadError = action.payload ?? LOAD_ERROR_MESSAGE
        state.loading = false
      })
      .addCase(reloadBoard.pending, (state) => {
        state.loadError = ''
        state.loading = true
      })
      .addCase(reloadBoard.fulfilled, (state, action) => {
        state.actionError = ''
        state.loading = false
        state.tasks = action.payload
      })
      .addCase(reloadBoard.rejected, (state, action) => {
        state.loadError = action.payload ?? LOAD_ERROR_MESSAGE
        state.loading = false
      })
      .addCase(submitTask.pending, (state) => {
        state.actionError = ''
        state.isSaving = true
      })
      .addCase(submitTask.fulfilled, (state, action) => {
        state.draft = seedTaskDraft()
        state.editingTaskId = null
        state.isModalOpen = false
        state.isSaving = false
        state.tasks = action.payload
      })
      .addCase(submitTask.rejected, (state, action) => {
        state.actionError = action.payload ?? SAVE_ERROR_MESSAGE
        state.isSaving = false
      })
      .addCase(moveTask.pending, (state) => {
        state.actionError = ''
        state.isSaving = true
      })
      .addCase(moveTask.fulfilled, (state, action) => {
        state.isSaving = false
        state.tasks = action.payload
      })
      .addCase(moveTask.rejected, (state, action) => {
        state.actionError = action.payload ?? SAVE_ERROR_MESSAGE
        state.isSaving = false
      })
  },
})

export const {
  closeModal,
  dismissActionError,
  endDragging,
  enterDropZone,
  leaveDropZone,
  openCreateModal,
  openEditModal,
  startDragging,
  updateDraftField,
} = taskBoardSlice.actions

export default taskBoardSlice.reducer
