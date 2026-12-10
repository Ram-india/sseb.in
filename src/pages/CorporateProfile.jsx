import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaArrowRight, FaBars, FaTimes } from 'react-icons/fa'
import AboutSSEB from '../components/corporate-profile/AboutSSEB'
import Capabilities from '../components/corporate-profile/Capabilities'
import CompanyOverview from '../components/corporate-profile/CompanyOverview'
import CompanyProfilePage from '../components/corporate-profile/CompanyProfilePage'
import ContactPage from '../components/corporate-profile/ContactPage'
import ContentsPage from '../components/corporate-profile/ContentsPage'
import DirectorProfilePage from '../components/corporate-profile/DirectorProfilePage'
import EducationalTrustPage from '../components/corporate-profile/EducationalTrustPage'
import Industries from '../components/corporate-profile/Industries'
import ProfileCover from '../components/corporate-profile/ProfileCover'
import ProfileFooter from '../components/corporate-profile/ProfileFooter'
import ProfileHeader from '../components/corporate-profile/ProfileHeader'
import ProjectDetailPage from '../components/corporate-profile/ProjectDetailPage'
import ProjectGalleryPage from '../components/corporate-profile/ProjectGalleryPage'
import Projects from '../components/corporate-profile/Projects'
import QualityCommitment from '../components/corporate-profile/QualityCommitment'
import Services from '../components/corporate-profile/Services'
import VisionMission from '../components/corporate-profile/VisionMission'
import WhyChooseSSEB from '../components/corporate-profile/WhyChooseSSEB'
import { completedProjects } from '../data/completedProjects'
import { ongoingProjects } from '../data/ongoingProjects'
import Seo from '../components/Seo'
import '../styles/corporate-profile.css'
import '../styles/corporate-profile-print.css'

const ProjectMapPage = lazy(() => import('../components/corporate-profile/ProjectMapPage'))

const leadingPages = [
  { id: 'page-3', title: 'Company Overview', pageNumber: 3 },
  { id: 'page-4', title: 'About SSEB', pageNumber: 4 },
  { id: 'page-5', title: 'Company Profile', pageNumber: 5 },
  { id: 'page-6', title: 'Director Profile', pageNumber: 6 },
  { id: 'page-7', title: 'Vision & Mission', pageNumber: 7 },
  { id: 'page-8', title: 'Educational Trust', pageNumber: 8 },
  { id: 'page-9', title: 'Engineering Services', pageNumber: 9 },
  { id: 'page-10', title: 'Engineering Capabilities', pageNumber: 10 },
]

const contentsPage = { id: 'page-2', title: 'Contents', pageNumber: 2 }
const projectPortfolioPage = leadingPages.length + 3
const projectMapPageNumber = projectPortfolioPage + 1
const projectStartPage = projectMapPageNumber + 1

function projectImages(project) {
  return [...new Set([project.cover, ...(project.gallery ?? [])].filter(Boolean))]
}

function buildProjectSection(projects, status, firstPage) {
  let pageNumber = firstPage
  const entries = []
  const pages = []

  for (const project of projects) {
    const images = projectImages(project)
    const entry = {
      id: `page-${pageNumber}`,
      title: project.title,
      pageNumber,
      project,
      status,
      images,
    }
    entries.push(entry)
    pages.push(entry)
    pageNumber += 1

    const galleryImages = images.slice(1)
    for (let offset = 0; offset < galleryImages.length; offset += 6) {
      const photoPage = {
        id: `page-${pageNumber}`,
        title: `${project.title} — Project Photographs`,
        pageNumber,
        project,
        status,
        images: galleryImages.slice(offset, offset + 6),
        firstPhotoNumber: offset + 2,
        galleryPage: true,
        galleryPart: Math.floor(offset / 6) + 1,
      }
      pages.push(photoPage)
      pageNumber += 1
    }
  }

  return { entries, pages, nextPage: pageNumber }
}

const completedSection = buildProjectSection(completedProjects, 'completed', projectStartPage)
const ongoingSection = buildProjectSection(ongoingProjects, 'ongoing', completedSection.nextPage)
const completedEntries = completedSection.entries
const ongoingEntries = ongoingSection.entries
const projectEntries = [...completedSection.pages, ...ongoingSection.pages]
const portfolioPage = {
  id: `page-${projectPortfolioPage}`,
  title: 'Project Portfolio',
  pageNumber: projectPortfolioPage,
}
const projectMapPage = {
  id: `page-${projectMapPageNumber}`,
  title: 'India Project Map',
  pageNumber: projectMapPageNumber,
}
const trailingStartPage = ongoingSection.nextPage
const trailingPages = [
  { id: `page-${trailingStartPage}`, title: 'Industries & Sectors', pageNumber: trailingStartPage },
  { id: `page-${trailingStartPage + 1}`, title: 'Quality Policy & Safety', pageNumber: trailingStartPage + 1 },
  { id: `page-${trailingStartPage + 2}`, title: 'Why Choose SSEB', pageNumber: trailingStartPage + 2 },
  { id: `page-${trailingStartPage + 3}`, title: 'Contact & Enquiries', pageNumber: trailingStartPage + 3 },
]
const profilePages = [
  { id: 'page-1', title: 'Cover Page', pageNumber: 1 },
  contentsPage,
  ...leadingPages,
  portfolioPage,
  projectMapPage,
  ...projectEntries.map(({ id, title, pageNumber }) => ({ id, title, pageNumber })),
  ...trailingPages,
]
const contentsSections = [
  { id: 'cover', title: 'Cover', pageNumber: 1 },
  contentsPage,
  ...leadingPages,
  portfolioPage,
  projectMapPage,
  {
    id: 'completed-projects',
    title: 'Completed Projects',
    pageNumber: completedEntries[0]?.pageNumber,
    pageRange: `${completedEntries[0]?.pageNumber}–${completedSection.nextPage - 1}`,
  },
  {
    id: 'ongoing-projects',
    title: 'Ongoing Projects',
    pageNumber: ongoingEntries[0]?.pageNumber,
    pageRange: `${ongoingEntries[0]?.pageNumber}–${ongoingSection.nextPage - 1}`,
  },
  ...trailingPages,
]

function PageFrame({ number, title, children, totalPages, cover = false }) {
  return (
    <article
      id={`page-${number}`}
      className={`a4-page${cover ? ' a4-page--cover' : ''}`}
      aria-label={`Page ${number}: ${title}`}
      data-profile-page={number}
    >
      {cover ? (
        children
      ) : (
        <>
          <ProfileHeader pageNumber={number} totalPages={totalPages} title={title} />
          <div className="a4-page__content">{children}</div>
          <ProfileFooter pageNumber={number} totalPages={totalPages} />
        </>
      )}
    </article>
  )
}

export default function CorporateProfile() {
  const documentRef = useRef(null)
  const [activePage, setActivePage] = useState(1)
  const [isPrinting, setIsPrinting] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)

  useEffect(() => {
    const root = documentRef.current
    if (!root) return undefined

    let frame = null
    const updateActivePage = () => {
      frame = null
      const toolbarBottom =
        document.querySelector('.profile-action-bar')?.getBoundingClientRect().bottom ?? 0
      const readingLine = toolbarBottom + 80
      const current = [...root.querySelectorAll('[data-profile-page]')].reduce(
        (closest, page) =>
          Math.abs(page.getBoundingClientRect().top - readingLine) <
          Math.abs(closest.getBoundingClientRect().top - readingLine)
            ? page
            : closest,
      )
      if (current) setActivePage(Number(current.dataset.profilePage))
    }
    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActivePage)
    }

    updateActivePage()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const handleAfterPrint = () => setIsPrinting(false)
    window.addEventListener('afterprint', handleAfterPrint)
    return () => window.removeEventListener('afterprint', handleAfterPrint)
  }, [])

  const scrollToPage = useCallback((pageNumber) => {
    const page = document.getElementById(`page-${pageNumber}`)
    if (!page) return
    setActivePage(pageNumber)
    setTocOpen(false)
    page.scrollIntoView({
      behavior: Math.abs(pageNumber - activePage) > 3 ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [activePage])

  const handleDownloadPDF = () => {
    setIsPrinting(true)
    window.setTimeout(() => window.print(), 250)
  }

  const movePage = (offset) => {
    scrollToPage(Math.min(profilePages.length, Math.max(1, activePage + offset)))
  }

  return (
    <main className={`profile-wrapper${isPrinting ? ' is-printing' : ''}`}>
      <Seo
        title="Digital Corporate Profile | SSEB"
        description="Explore the digital corporate profile of Sree Saravana Engineering Bhavani Private Limited."
        keywords="SSEB corporate profile, engineering, hydro power, infrastructure, Bhavani"
      />

      <header className="profile-action-bar no-print">
        <div className="action-container">
          <Link to="/" className="brand-badge" aria-label="SSEB home">
            <span className="accent-dot" />
            <strong>SSEB Corporate Profile</strong>
            <span className="brand-badge__edition">45th Anniversary Edition · Est. 1981</span>
          </Link>

          <div className="profile-actions">
            <div className="profile-page-nav">
              <button
                type="button"
                className="profile-page-nav__toggle"
                aria-expanded={tocOpen}
                aria-controls="profile-page-menu"
                onClick={() => setTocOpen((open) => !open)}
              >
                {tocOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                <span>Page {activePage} of {profilePages.length}</span>
              </button>
              {tocOpen && (
                <nav id="profile-page-menu" className="profile-page-menu" aria-label="Corporate profile pages">
                  {profilePages.map((page, index) => (
                    <button
                      type="button"
                      key={page.id}
                      aria-current={activePage === index + 1 ? 'page' : undefined}
                      onClick={() => scrollToPage(page.pageNumber)}
                    >
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {page.title}
                    </button>
                  ))}
                </nav>
              )}
            </div>

            <div className="profile-page-arrows" aria-label="Navigate pages">
              <button
                type="button"
                onClick={() => movePage(-1)}
                disabled={activePage === 1}
                aria-label="Previous page"
              >
                <FaArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => movePage(1)}
                disabled={activePage === profilePages.length}
                aria-label="Next page"
              >
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
            <button type="button" onClick={handleDownloadPDF} className="btn-download-pdf">
              Download Corporate Profile (PDF)
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          className="profile-reading-progress"
          role="progressbar"
          aria-label="Corporate profile reading progress"
          aria-valuemin={1}
          aria-valuemax={profilePages.length}
          aria-valuenow={activePage}
        >
          <span style={{ width: `${(activePage / profilePages.length) * 100}%` }} />
        </div>
      </header>

      <div ref={documentRef} className="profile-document">
        <PageFrame number={1} title="Cover Page" totalPages={profilePages.length} cover>
          <ProfileCover />
        </PageFrame>
        <PageFrame number={2} title="Contents" totalPages={profilePages.length}>
          <ContentsPage sections={contentsSections} onSelectPage={scrollToPage} />
        </PageFrame>
        <PageFrame number={3} title="Company Overview" totalPages={profilePages.length}>
          <CompanyOverview />
        </PageFrame>
        <PageFrame number={4} title="About SSEB" totalPages={profilePages.length}>
          <AboutSSEB />
        </PageFrame>
        <PageFrame number={5} title="Company Profile" totalPages={profilePages.length}>
          <CompanyProfilePage />
        </PageFrame>
        <PageFrame number={6} title="Director Profile" totalPages={profilePages.length}>
          <DirectorProfilePage />
        </PageFrame>
        <PageFrame number={7} title="Vision & Mission" totalPages={profilePages.length}>
          <VisionMission />
        </PageFrame>
        <PageFrame number={8} title="Educational Trust" totalPages={profilePages.length}>
          <EducationalTrustPage />
        </PageFrame>
        <PageFrame number={9} title="Engineering & Construction Services" totalPages={profilePages.length}>
          <Services />
        </PageFrame>
        <PageFrame number={10} title="Technical & Engineering Capabilities" totalPages={profilePages.length}>
          <Capabilities />
        </PageFrame>
        <PageFrame number={projectPortfolioPage} title="Projects & Experience" totalPages={profilePages.length}>
          <Projects
            completedEntries={completedEntries}
            ongoingEntries={ongoingEntries}
            onSelectPage={scrollToPage}
          />
        </PageFrame>
        <PageFrame number={projectMapPageNumber} title="India Project Map" totalPages={profilePages.length}>
          <Suspense fallback={<div className="profile-map-page__loading">Loading project map…</div>}>
            <ProjectMapPage />
          </Suspense>
        </PageFrame>
        {projectEntries.map((entry) => (
          <PageFrame
            key={entry.id}
            number={entry.pageNumber}
            title={entry.title}
            totalPages={profilePages.length}
          >
            {entry.galleryPage
              ? <ProjectGalleryPage entry={entry} />
              : <ProjectDetailPage entry={entry} />}
          </PageFrame>
        ))}
        <PageFrame number={trailingStartPage} title="Industries & Sectors Served" totalPages={profilePages.length}>
          <Industries />
        </PageFrame>
        <PageFrame number={trailingStartPage + 1} title="Quality Policy & Safety" totalPages={profilePages.length}>
          <QualityCommitment />
        </PageFrame>
        <PageFrame number={trailingStartPage + 2} title="Why Choose SSEB" totalPages={profilePages.length}>
          <WhyChooseSSEB />
        </PageFrame>
        <PageFrame number={trailingStartPage + 3} title="Contact & Business Enquiries" totalPages={profilePages.length}>
          <ContactPage />
        </PageFrame>
      </div>
    </main>
  )
}
