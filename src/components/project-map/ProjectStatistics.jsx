import CountUp from '../CountUp'

function Statistic({ label, value }) {
  return (
    <div className="min-w-0 rounded-2xl border border-line bg-surface px-3 py-3 sm:px-5 sm:py-4">
      <p className="font-heading text-2xl font-bold tracking-tight text-ink">
        <CountUp to={value} />
      </p>
      <p className="mt-1 break-words text-xs font-semibold uppercase leading-4 tracking-[0.08em] text-muted">
        {label}
      </p>
    </div>
  )
}

export default function ProjectStatistics({ projects }) {
  const states = new Set(projects.map((project) => project.state)).size
  const disciplines = new Set(projects.flatMap((project) => project.categories)).size

  return (
    <div aria-label="Mapped project statistics" className="grid min-w-0 grid-cols-3 gap-3">
      <Statistic label="Mapped projects" value={projects.length} />
      <Statistic label="States represented" value={states} />
      <Statistic label="Disciplines" value={disciplines} />
    </div>
  )
}
