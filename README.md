# Workflow Command Center

A task and workflow management interface built with React, TypeScript, Redux Toolkit, Vite, and Tailwind CSS.

The app supports:

- viewing tasks by status
- creating and editing tasks
- moving tasks between stages
- searching by title
- filtering by assignee and priority
- loading, empty, and error states
- local persistence with `localStorage`

## Setup

### Requirements

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

```bash
http://127.0.0.1:5173
```

### Build for production

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Architecture Decisions

### 1. React + TypeScript + Vite

I used Vite for fast local development and a lightweight build setup. TypeScript helps keep task data, filters, and Redux actions consistent across the app.

### 2. Redux Toolkit for application state

Redux Toolkit manages the main app state in one place.

- `taskBoardSlice` handles task data, modal state, drag state, loading state, and async actions.
- `taskFiltersSlice` handles search and filter state.

This keeps the business logic centralized and makes the UI components simpler.

Relevant files:

- [src/store/store.ts](src/store/store.ts)
- [src/store/slices/taskBoardSlice.ts](src/store/slices/taskBoardSlice.ts)
- [src/store/slices/taskFiltersSlice.ts](src/store/slices/taskFiltersSlice.ts)

### 3. Custom hooks as a small UI-facing layer

Even though Redux is used underneath, the UI does not directly contain much Redux code. Instead:

- `useTaskBoard()` exposes board actions and state
- `useTaskFilters()` exposes filter state and actions

This keeps components easier to read and change.

Relevant files:

- [src/hooks/useTaskBoard.ts](src/hooks/useTaskBoard.ts)
- [src/hooks/useTaskFilters.ts](src/hooks/useTaskFilters.ts)

### 4. Presentational component split

The screen is divided into smaller focused components:

- `TaskToolbar` for search and filters
- `TaskBoard` for the board layout
- `TaskColumn` for each workflow stage
- `TaskCard` for each task
- `TaskModal` for create/edit
- `BoardState` for loading, error, and empty UI

This makes the app easier to maintain than putting all UI and logic inside `App.tsx`.

### 5. Mock persistence through a local API layer

Instead of calling `localStorage` directly from components or Redux reducers, the app uses a small storage layer in:

- [src/lib/taskApi.ts](src/lib/taskApi.ts)

This keeps persistence concerns separate from UI concerns and makes it easier to replace with a real backend later.

### 6. Utility functions for derived logic

Filtering, sorting, summaries, and date formatting live in:

- [src/utils/taskUtils.ts](src/utils/taskUtils.ts)

This avoids repeating logic across components and selectors.

### 7. Tailwind CSS with shared class tokens

Tailwind is used for styling, and repeated utility groups are collected in:

- [src/lib/uiClasses.ts](src/lib/uiClasses.ts)

This keeps components from becoming too noisy with long class strings while still staying inside a Tailwind-based system.

## Project Structure

```text
src/
  components/      UI pieces
  constants/       shared UI/filter constants
  data/            demo seed data
  hooks/           UI-friendly wrappers around Redux
  lib/             local storage API and shared UI classes
  store/           Redux store, slices, selectors, typed hooks
  utils/           filtering, sorting, formatting helpers
  App.tsx          top-level page composition
  main.tsx         app bootstrap
  types.ts         shared TypeScript types
```

## Data Flow

At a high level:

1. `main.tsx` mounts the app and provides the Redux store.
2. `App.tsx` reads state through `useTaskBoard()` and `useTaskFilters()`.
3. Redux slices update the store when the user creates, edits, moves, or filters tasks.
4. Async thunks call `taskApi.ts` to load or save tasks.
5. `taskApi.ts` reads/writes browser `localStorage`.
6. Selectors and utility functions prepare filtered and grouped task data for rendering.

## Tradeoffs Made

### 1. Local persistence instead of a real backend

Using `localStorage` keeps the app easy to run and demo, but it is not multi-user, not shareable across devices, and not suitable for production collaboration.

### 2. Redux for a relatively small app

Redux Toolkit adds structure and scalability, which is useful for this assignment, but it is more code than local component state would require for a very small app.

### 3. No drag-and-drop library

The board uses native drag-and-drop behavior. This keeps dependencies low, but a dedicated library could improve accessibility and give smoother reordering behavior.

### 4. Shared Tailwind class constants

This improves readability, but it is a small abstraction on top of Tailwind. Some teams prefer pure inline utilities everywhere, while others may prefer a component styling system.

### 5. Seeded mock data

The first-load experience is stronger because the board is not empty, but that also means the app behaves more like a demo product than a blank real production workspace.

## What I Would Improve With More Time

- Add task deletion and confirmation flows.
- Add better form validation with inline field-level messages.
- Add unit tests for Redux slices, selectors, and utility functions.
- Add integration tests for core flows like create, edit, move, and filter.
- Improve drag-and-drop accessibility for keyboard users.
- Add optimistic updates and better save-state feedback.
- Replace `localStorage` with a real API layer and server-backed persistence.
- Support task comments, labels, and richer assignee models.
- Add URL-based filters so search/filter state can be shared.
- Improve mobile interactions for drag/move actions.

## Notes

- The app seeds initial data from [src/data/seedTasks.ts](src/data/seedTasks.ts) the first time it runs.
- If saved data becomes invalid, the app shows an error state and allows resetting demo data.
