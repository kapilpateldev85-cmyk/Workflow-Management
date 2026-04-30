import { configureStore } from '@reduxjs/toolkit'
import taskBoardReducer from './slices/taskBoardSlice'
import taskFiltersReducer from './slices/taskFiltersSlice'

export const store = configureStore({
  reducer: {
    taskBoard: taskBoardReducer,
    taskFilters: taskFiltersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
