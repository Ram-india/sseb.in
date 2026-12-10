import formatProjectTitle from './projectTitle'

export default function ProjectGalleryPage({ entry }) {
  const { project, images, galleryPart, firstPhotoNumber, status } = entry
  const displayTitle = formatProjectTitle(project.title)

  return (
    <section className="profile-project-gallery-page">
      <div className="profile-project-gallery-page__intro">
        <p className="profile-eyebrow">
          {status === 'completed' ? 'Completed project' : 'Ongoing project'}
          {galleryPart > 1 ? ` · Photo set ${galleryPart}` : ''}
        </p>
        <h2 className={project.title.length > 70 ? 'is-long' : project.title.length > 45 ? 'is-medium' : 'is-short'}>
          {displayTitle}
        </h2>
        <p>Project photographs published by SSEB.</p>
      </div>
      <div className="profile-project-gallery-page__grid">
        {images.map((image, index) => (
          <figure key={image}>
            <img
              src={image}
              alt={`${project.title} — project photograph ${firstPhotoNumber + index}`}
              loading="eager"
            />
            <figcaption>{displayTitle}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
