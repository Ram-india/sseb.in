import { Link } from 'react-router-dom'
import { ArrowRightIcon, MapPinIcon } from '../Icons'

export default function ProjectCard({ project, selected, onSelect }) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border bg-surface transition-all hover:-translate-y-1 hover:shadow-cardHover ${
        selected ? 'border-accent shadow-card' : 'border-line'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-pressed={selected}
        className="block w-full text-left focus-visible:outline-offset-[-3px]"
      >
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="h-44 w-full bg-subtle object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="p-5">
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">
            {project.category}
          </span>
          <h3 className="mt-2 line-clamp-2 min-h-[3.5rem] text-left text-base font-bold leading-snug text-ink">
            {project.name}
          </h3>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
            <MapPinIcon className="h-4 w-4 shrink-0 text-accent" />
            {project.location}, {project.state}
          </p>
          <p className="mt-2 text-xs text-muted">
            {project.year ? `Register year ${project.year}` : 'Year not listed'}
          </p>
        </div>
      </button>
      <div className="border-t border-line px-5 py-3">
        <Link to={project.detailTo} className="link-arrow text-sm">
          View details
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  )
}
