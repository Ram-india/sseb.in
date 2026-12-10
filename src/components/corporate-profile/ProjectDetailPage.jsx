import { Link } from 'react-router-dom'
import { FaMapMarkerAlt } from 'react-icons/fa'
import formatProjectTitle from './projectTitle'

const categoryLabels = {
  hydro: 'Hydro power',
  dam: 'Dam & gate works',
  water: 'Water resources',
  civil: 'Civil & infrastructure',
}

export default function ProjectDetailPage({ entry }) {
  const { project, status } = entry
  const cover = entry.images[0]
  const description = status === 'completed' ? project.description : project.body
  const client = project.department ?? project.client
  const location = project.place
  const titleLength = project.title.length
  const displayTitle = formatProjectTitle(project.title)
  const projectUrl =
    status === 'completed' ? `/projects/completed-projects/${project.slug}` : null

  return (
    <article className={`profile-project-detail profile-project-detail--${status}`}>
      <div className="profile-project-detail__heading">
        <p className="profile-eyebrow">
          {status === 'completed' ? 'Completed project' : 'Ongoing project'}
        </p>
        <h2 className={titleLength > 70 ? 'is-long' : titleLength > 46 ? 'is-medium' : 'is-short'}>
          {displayTitle}
        </h2>
      </div>

      <figure className="profile-project-detail__hero">
        {cover ? (
          <img src={cover} alt={`${project.title} — project photograph`} />
        ) : (
          <div className="profile-project-detail__no-photo">
            Project photography is not available in the published project register.
          </div>
        )}
        <figcaption>{displayTitle}</figcaption>
      </figure>

      <div className="profile-project-detail__facts">
        <div>
          <span>Project category</span>
          <strong>
            {status === 'ongoing'
              ? 'Ongoing works'
              : categoryLabels[project.category] ?? 'Engineering works'}
          </strong>
        </div>
        {client && <div><span>Client / department</span><strong>{client}</strong></div>}
        {location && (
          <div>
            <span>Published location</span>
            <strong><FaMapMarkerAlt aria-hidden="true" />{location}</strong>
          </div>
        )}
      </div>

      <section className="profile-project-detail__description">
        <p className="profile-eyebrow">{status === 'completed' ? 'Project details' : 'Published scope'}</p>
        <p>{description}</p>
      </section>

      {project.scope?.length > 0 && (
        <section className="profile-project-detail__scope">
          <p className="profile-eyebrow">Scope highlights</p>
          <ul>
            {project.scope.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      {projectUrl && (
        <Link to={projectUrl} className="profile-project-detail__link no-print">
          View project details on SSEB website
        </Link>
      )}
    </article>
  )
}
