import { type Task, type TaskDraft } from '../types'

export const seedTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Outline onboarding checklist',
    description: 'Document the first-week setup steps for new product designers and include tooling access notes.',
    assignee: 'Avery',
    priority: 'High',
    status: 'Backlog',
    dueDate: '2026-05-07',
    createdAt: '2026-04-18T09:00:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Ship analytics dashboard refresh',
    description: 'Finalize the KPI header, tighten mobile spacing, and confirm event tracking with engineering.',
    assignee: 'Jordan',
    priority: 'Critical',
    status: 'In Progress',
    dueDate: '2026-05-02',
    createdAt: '2026-04-20T13:30:00.000Z',
  },
  {
    id: 'task-3',
    title: 'Collect QA notes for release 2.4',
    description: 'Resolve open regression comments, tag blockers, and consolidate screen recordings into a single thread.',
    assignee: 'Mina',
    priority: 'Medium',
    status: 'In Review',
    dueDate: '2026-05-03',
    createdAt: '2026-04-22T08:15:00.000Z',
  },
  {
    id: 'task-4',
    title: 'Migrate billing copy',
    description: 'Replace legacy pricing language across the checkout and account settings surfaces.',
    assignee: 'Leo',
    priority: 'Low',
    status: 'Done',
    dueDate: '2026-04-27',
    createdAt: '2026-04-14T10:45:00.000Z',
  },
  {
    id: 'task-5',
    title: 'Prepare stakeholder review deck',
    description: 'Summarize weekly progress, risk items, and decisions needed before the partner sync.',
    assignee: 'Avery',
    priority: 'High',
    status: 'In Progress',
    dueDate: '2026-05-05',
    createdAt: '2026-04-24T11:20:00.000Z',
  },
  {
    id: 'task-6',
    title: 'Backfill support macros',
    description: 'Create missing templated responses for refunds, account recovery, and invoice requests.',
    assignee: 'Jordan',
    priority: 'Medium',
    status: 'Backlog',
    dueDate: '2026-05-11',
    createdAt: '2026-04-16T16:10:00.000Z',
  },
]

const getDefaultDueDate = () => {
  const nextWeek = new Date()
  nextWeek.setDate(nextWeek.getDate() + 7)
  return nextWeek.toISOString().slice(0, 10)
}

export const seedTaskDraft = (): TaskDraft => ({
  title: '',
  description: '',
  assignee: '',
  priority: 'Medium',
  status: 'Backlog',
  dueDate: getDefaultDueDate(),
})
