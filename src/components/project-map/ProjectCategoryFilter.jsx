const categoryColors = {
  'Hydro Power': 'bg-sky-500',
  'Solar Energy': 'bg-amber-400',
  'Civil Engineering': 'bg-emerald-500',
  'Mechanical Engineering': 'bg-violet-500',
  'Electrical Engineering': 'bg-rose-500',
}

export default function ProjectCategoryFilter({ categories, active, counts, onChange }) {
  return (
    <div
      role="group"
      aria-label="Filter projects by engineering category"
      className="no-scrollbar flex min-w-0 gap-2 overflow-x-auto pb-2"
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          aria-pressed={active === category}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
            active === category
              ? 'border-ink bg-ink text-white'
              : 'border-line bg-surface text-body hover:border-ink/30 hover:text-ink'
          }`}
        >
          {category !== 'All Projects' && (
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${categoryColors[category]}`}
            />
          )}
          {category}
          <span className={`text-xs tabular-nums ${active === category ? 'text-white/70' : 'text-muted'}`}>
            {counts[category] ?? 0}
          </span>
        </button>
      ))}
    </div>
  )
}
