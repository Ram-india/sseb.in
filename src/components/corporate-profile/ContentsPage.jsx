import { FaArrowRight } from 'react-icons/fa'

export default function ContentsPage({ sections, onSelectPage }) {
  return (
    <div className="profile-contents">
      <div className="profile-contents__intro">
        <p className="profile-eyebrow">Inside this profile</p>
        <h2>Engineering, experience &amp; impact.</h2>
        <p>Navigate the company story, leadership, project portfolio and community work.</p>
      </div>
      <nav className="profile-contents__list" aria-label="Corporate profile contents">
        {sections.map((section, index) => (
          <button
            type="button"
            className="profile-contents__item"
            key={section.id}
            onClick={() => onSelectPage(section.pageNumber)}
          >
            <span className="profile-contents__index">{String(index + 1).padStart(2, '0')}</span>
            <strong>{section.title}</strong>
            <span className="profile-contents__page">
              {section.pageRange ?? section.pageNumber}
            </span>
            <FaArrowRight aria-hidden="true" />
          </button>
        ))}
      </nav>
      <div className="profile-contents__anniversary">
        <strong>45 years in business</strong>
        <span>Established 1981 · Bhavani, Tamil Nadu</span>
      </div>
    </div>
  )
}
