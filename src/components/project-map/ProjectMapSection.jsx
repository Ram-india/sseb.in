import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { projectLocations, projectMapCategories } from '../../data/projectLocations'
import IndiaMap from './IndiaMap'
import ProjectCard from './ProjectCard'
import ProjectCategoryFilter from './ProjectCategoryFilter'
import ProjectDetailsPanel from './ProjectDetailsPanel'
import ProjectSearch from './ProjectSearch'
import ProjectStatistics from './ProjectStatistics'

export default function ProjectMapSection() {
  const [category, setCategory] = useState('All Projects')
  const [state, setState] = useState('All states')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(projectLocations[0]?.id ?? null)
  const [showAllOnMap, setShowAllOnMap] = useState(true)
  const [focusRequest, setFocusRequest] = useState(null)
  const [tileError, setTileError] = useState(false)

  const states = useMemo(
    () => [...new Set(projectLocations.map((project) => project.state))].sort(),
    [],
  )

  const categoryCounts = useMemo(
    () => ({
      'All Projects': projectLocations.length,
      ...Object.fromEntries(
        projectMapCategories.slice(1).map((label) => [
          label,
          projectLocations.filter((project) => project.categories.includes(label)).length,
        ]),
      ),
    }),
    [],
  )

  const visibleProjects = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return projectLocations.filter((project) => {
      const matchesCategory =
        category === 'All Projects' || project.categories.includes(category)
      const matchesState = state === 'All states' || project.state === state
      const matchesSearch =
        !query ||
        [project.name, project.location, project.district, project.state, project.client]
          .filter(Boolean)
          .some((value) => value.toLocaleLowerCase().includes(query))
      return matchesCategory && matchesState && matchesSearch
    })
  }, [category, search, state])

  const selectedProject = visibleProjects.find((project) => project.id === selectedId) ?? null
  const mapProjects = useMemo(
    () => (showAllOnMap ? visibleProjects : selectedProject ? [selectedProject] : []),
    [selectedProject, showAllOnMap, visibleProjects],
  )

  useEffect(() => {
    if (selectedProject) return
    setSelectedId(visibleProjects[0]?.id ?? null)
  }, [selectedProject, visibleProjects])

  const selectProject = useCallback((project, { focus = false } = {}) => {
    setSelectedId(project.id)
    setShowAllOnMap(false)
    if (focus) {
      setFocusRequest({
        id: project.id,
        position: [project.latitude, project.longitude],
        nonce: Date.now(),
      })
    }
  }, [])

  const handleReset = () => {
    setCategory('All Projects')
    setState('All states')
    setSearch('')
    setSelectedId(projectLocations[0]?.id ?? null)
    setShowAllOnMap(true)
    setFocusRequest(null)
  }

  return (
    <section
      aria-labelledby="project-map-title"
      className="my-12 min-w-0 rounded-3xl border border-line bg-subtle/60 p-4 sm:my-16 sm:p-7 lg:p-9"
    >
      <div className="mx-auto w-full min-w-0">
        <div className="max-w-3xl">
          <p className="eyebrow">SSEB Project Portfolio</p>
          <h2 id="project-map-title" className="display-2 mt-3">
            Our Engineering Footprint Across India
          </h2>
          <p className="mt-4 text-base leading-7 text-body">
            Delivering engineering excellence through infrastructure, hydroelectric power,
            renewable energy and industrial development projects.
          </p>
        </div>

        <div className="mt-7">
          <ProjectStatistics projects={projectLocations} />
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ProjectSearch value={search} onChange={setSearch} />
          <label className="sr-only" htmlFor="project-map-state">Filter projects by state</label>
          <select
            id="project-map-state"
            value={state}
            onChange={(event) => setState(event.target.value)}
            className="rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            <option>All states</option>
            {states.map((item) => <option key={item}>{item}</option>)}
          </select>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-line px-4 py-3 text-sm font-semibold text-body transition-colors hover:border-ink/30 hover:text-ink"
          >
            Reset filters
          </button>
        </div>

        <div className="mt-4">
          <ProjectCategoryFilter
            categories={projectMapCategories}
            active={category}
            counts={categoryCounts}
            onChange={setCategory}
          />
        </div>

        <p aria-live="polite" className="mt-3 text-sm text-muted">
          Showing <span className="font-semibold text-ink">{visibleProjects.length}</span> of{' '}
          {projectLocations.length} mapped projects in results
        </p>
        <p className="mt-1 text-xs text-muted">
          {showAllOnMap
            ? 'All projects matching your filters are shown on the map.'
            : 'Only the selected project is shown on the map. Reset filters to show all projects.'}
        </p>

        <div className="mt-5 grid min-w-0 items-stretch gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
          <IndiaMap
            projects={mapProjects}
            selected={selectedProject}
            onSelect={selectProject}
            focusRequest={focusRequest}
            tileError={tileError}
            onTileError={() => setTileError(true)}
          />
          <ProjectDetailsPanel project={selectedProject} />
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="title-md">Explore mapped projects</h3>
              <p className="mt-1 text-sm text-muted">
                Select a project card to locate it on the map.
              </p>
            </div>
            <span className="text-sm font-medium text-muted">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          {visibleProjects.length ? (
            <motion.ul layout className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((project) => (
                <motion.li layout key={project.id}>
                  <ProjectCard
                    project={project}
                    selected={project.id === selectedId}
                    onSelect={(item) => selectProject(item, { focus: true })}
                  />
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <div className="mt-5 rounded-2xl border border-line bg-surface p-8 text-center">
              <h4 className="font-semibold text-ink">No projects match these filters</h4>
              <p className="mt-2 text-sm text-muted">Try another search or reset your filters.</p>
              <button type="button" onClick={handleReset} className="btn-primary mt-5">
                Reset filters
              </button>
            </div>
          )}
        </div>

        <p className="mt-8 border-t border-line pt-4 text-xs leading-5 text-muted">
          Project names, locations, clients and images are taken from SSEB’s existing project
          records. Map pins mark the associated named town or landmark—not surveyed worksite
          boundaries. Coordinates and map tiles © OpenStreetMap contributors.
        </p>
      </div>
    </section>
  )
}
