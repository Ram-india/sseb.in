import { useState } from 'react'
import { projectLocations } from '../../data/projectLocations'
import IndiaMap from '../project-map/IndiaMap'

export default function ProjectMapPage() {
  const [selectedProject, setSelectedProject] = useState(projectLocations[0] ?? null)
  const [focusRequest, setFocusRequest] = useState(null)
  const [tileError, setTileError] = useState(false)

  const selectProject = (project, { focus = false } = {}) => {
    setSelectedProject(project)
    if (focus) {
      setFocusRequest({
        id: project.id,
        position: [project.latitude, project.longitude],
        nonce: Date.now(),
      })
    }
  }

  return (
    <div className="profile-map-page">
      <div className="profile-map-page__interactive">
        <div className="profile-map-page__layout">
          <div className="profile-map-page__map">
            <IndiaMap
              projects={projectLocations}
              selected={selectedProject}
              onSelect={selectProject}
              focusRequest={focusRequest}
              tileError={tileError}
              onTileError={() => setTileError(true)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
