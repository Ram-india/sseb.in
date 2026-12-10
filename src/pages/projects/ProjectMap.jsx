import { lazy, Suspense } from 'react'
import PageShell from '../../components/PageShell'

const ProjectMapSection = lazy(() => import('../../components/project-map/ProjectMapSection'))

export default function ProjectMap() {
  return (
    <PageShell
      section="Projects"
      title="Interactive Project Map"
      image="/assets/img/completed_projects/bhavani-bb-1/dam-upstream-side.jpg"
      wide
    >
      <p>
        Explore SSEB’s mapped engineering projects across India by location, category and project
        details.
      </p>

      <Suspense
        fallback={
          <div
            role="status"
            className="my-12 grid min-h-[420px] place-items-center rounded-3xl border border-line bg-subtle text-sm font-medium text-muted"
          >
            Loading SSEB’s interactive project map…
          </div>
        }
      >
        <ProjectMapSection />
      </Suspense>
    </PageShell>
  )
}
