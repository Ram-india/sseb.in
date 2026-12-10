import { useState } from 'react'
import AnniversaryBadge from '../AnniversaryBadge'
import formatProjectTitle from './projectTitle'

function ProjectDirectory({ title, entries, onSelectPage, startNumber, className = '' }) {
  return (
    <section className={`profile-project-directory ${className}`}>
      <h3>{title}<span>{entries.length} projects</span></h3>
      <table>
        <thead>
          <tr>
            <th scope="col">No.</th>
            <th scope="col">Project</th>
            <th scope="col">Page</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={entry.project.slug ?? entry.project.title}>
              <th scope="row">{String(startNumber + index).padStart(2, '0')}</th>
              <td>
                <button type="button" onClick={() => onSelectPage(entry.pageNumber)}>
                  {formatProjectTitle(entry.project.title)}
                </button>
              </td>
              <td className="profile-project-directory__page">
                <button type="button" onClick={() => onSelectPage(entry.pageNumber)}>
                  {entry.pageNumber}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default function Projects({
  completedEntries,
  ongoingEntries,
  onSelectPage,
}) {
  const [activeStatus, setActiveStatus] = useState('completed')
  const activeEntries = activeStatus === 'completed' ? completedEntries : ongoingEntries

  return (
    <div className="profile-projects">
      <div className="profile-projects__intro">
        <div>
          <p className="profile-eyebrow">Project portfolio · Completed & ongoing</p>
          <h2>Engineering work across power, water and civil infrastructure.</h2>
          <p>
            Browse the published project register. Select any entry to open its project details,
            scope and available photographs.
          </p>
        </div>
        <div className="profile-projects__anniversary">
          <AnniversaryBadge className="profile-projects__anniversary-mark" />
          <span>45 years in business</span>
          <small>Established 1981</small>
        </div>
      </div>

      <div className="profile-projects__stats" aria-label="Project portfolio summary">
        <div><strong>{completedEntries.length}</strong><span>Completed projects</span></div>
        <div><strong>{ongoingEntries.length}</strong><span>Ongoing projects</span></div>
        <div><strong>{completedEntries.length + ongoingEntries.length}</strong><span>Published project records</span></div>
      </div>

      <div className="profile-project-browser no-print">
        <div className="profile-project-browser__tabs" role="group" aria-label="Filter project list by status">
          <button
            type="button"
            aria-pressed={activeStatus === 'completed'}
            onClick={() => setActiveStatus('completed')}
          >
            Completed <span>{completedEntries.length}</span>
          </button>
          <button
            type="button"
            aria-pressed={activeStatus === 'ongoing'}
            onClick={() => setActiveStatus('ongoing')}
          >
            Ongoing <span>{ongoingEntries.length}</span>
          </button>
        </div>
      </div>

      <div className="profile-project-directory-grid profile-project-directory-grid--interactive no-print">
        <ProjectDirectory
          title={activeStatus === 'completed' ? 'Completed projects' : 'Ongoing projects'}
          entries={activeEntries}
          onSelectPage={onSelectPage}
          startNumber={1}
          className={activeStatus === 'ongoing' ? 'profile-project-directory--ongoing' : ''}
        />
      </div>

      <div className="profile-project-directory-grid profile-project-directory-grid--print">
        <ProjectDirectory
          title="Completed projects"
          entries={completedEntries}
          onSelectPage={onSelectPage}
          startNumber={1}
        />
        <ProjectDirectory
          title="Ongoing projects"
          entries={ongoingEntries}
          onSelectPage={onSelectPage}
          startNumber={1}
        />
      </div>

      <p className="profile-source-note">
        Project names, descriptions, client names, locations and photographs are drawn from SSEB’s
        published project register. Dates and additional details are not inferred where unpublished.
      </p>
    </div>
  )
}
