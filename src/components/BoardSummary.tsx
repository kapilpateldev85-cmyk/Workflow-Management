import { glassPanelClass } from '../lib/uiClasses'
import { type Task } from '../types'
import { getTaskSummary } from '../utils/taskUtils'

interface BoardSummaryProps {
  tasks: Task[]
}

export function BoardSummary({ tasks }: BoardSummaryProps) {
  const summary = getTaskSummary(tasks)

  return (
    <section className="mt-[22px] grid grid-cols-1 gap-[18px] md:grid-cols-3" aria-label="Board summary">
      <article className={`${glassPanelClass} rounded-[24px] px-6 py-[22px]`}>
        <span className="text-sm text-[#775e4a]">Total tasks</span>
        <strong className="my-3 block text-[2rem] text-[#20130d]">{summary.totalCount}</strong>
        <p className="m-0 text-[#4c392d]">{summary.completedCount} complete</p>
      </article>
      <article className={`${glassPanelClass} rounded-[24px] px-6 py-[22px]`}>
        <span className="text-sm text-[#775e4a]">Due soon</span>
        <strong className="my-3 block text-[2rem] text-[#20130d]">{summary.dueSoonCount}</strong>
        <p className="m-0 text-[#4c392d]">Within the next 7 days</p>
      </article>
      <article className={`${glassPanelClass} rounded-[24px] px-6 py-[22px]`}>
        <span className="text-sm text-[#775e4a]">Critical focus</span>
        <strong className="my-3 block text-[2rem] text-[#20130d]">{summary.criticalCount}</strong>
        <p className="m-0 text-[#4c392d]">High-risk work to unblock</p>
      </article>
    </section>
  )
}
