import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, MapPinIcon } from '../Icons'

function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false)

  if (!project.image || failed) {
    return (
      <div
        role="img"
        aria-label={`No photograph available for ${project.name}`}
        className="flex h-52 items-center justify-center bg-gradient-to-br from-deep to-slate-700 text-sm font-medium text-white/70"
      >
        Project photograph unavailable
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={project.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-52 w-full object-cover"
    />
  )
}

export default function ProjectDetailsPanel({ project }) {
  return (
    <div className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      {project ? (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="flex h-full flex-1 flex-col"
          >
            <div className="relative overflow-hidden bg-subtle">
              <ProjectImage key={project.id} project={project} />
              <span className="absolute left-4 top-4 rounded-full bg-deep/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="flex items-center gap-1.5 text-sm font-medium text-muted">
                <MapPinIcon className="h-4 w-4 shrink-0 text-accent" />
                {project.location}, {project.state}
              </p>
              <h3 className="mt-3 text-xl font-bold leading-snug text-ink">{project.name}</h3>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-line py-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Client</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {project.client || 'Not listed in project register'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Register year</dt>
                  <dd className="mt-1 font-medium text-ink">{project.year || 'Not listed'}</dd>
                </div>
              </dl>

              <p className="mt-4 line-clamp-4 text-sm leading-6 text-body">{project.description}</p>

              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Recorded scope</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.scope.map((item) => (
                    <li key={item} className="rounded-full bg-subtle px-2.5 py-1 text-xs text-body">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link to={project.detailTo} className="link-arrow mt-auto pt-5">
                View full project
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </motion.article>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-1 flex-col items-center justify-center p-8 text-center"
        >
          <MapPinIcon className="h-9 w-9 text-muted" />
          <h3 className="mt-4 text-lg font-bold text-ink">No matching projects</h3>
          <p className="mt-2 max-w-xs text-sm text-muted">
            Change your category, state or search to explore another project.
          </p>
        </motion.div>
      )}
    </div>
  )
}
