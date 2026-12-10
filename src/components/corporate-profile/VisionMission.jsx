import { FaBullseye, FaCompass } from 'react-icons/fa'

const statements = [
  {
    title: 'Vision',
    Icon: FaCompass,
    text: 'Provide high-quality services in different countries in order to be recognized as a key factor in our clients success and also determine to adopt the latest technolgies with fresh ideas by creating quality minded organisational setup to satisfy the client expectations on the ground of international level.',
  },
  {
    title: 'Mission',
    Icon: FaBullseye,
    text: 'To deliver the finest quality service in developing Society by employing innovative approaches. Development of Country through Leadership, Entrepreneurship and Ownership.',
  },
]

export default function VisionMission() {
  return (
    <div className="profile-ideals">
      <p className="profile-eyebrow">Published corporate direction</p>
      <h2>Purpose that guides our work.</h2>
      <div className="profile-ideals__cards">
        {statements.map(({ title, Icon, text }, index) => (
          <article className={`profile-ideal-card profile-ideal-card--${index + 1}`} key={title}>
            <span className="profile-icon"><Icon aria-hidden="true" /></span>
            <span className="profile-ideal-card__label">{title}</span>
            <h3>{title === 'Vision' ? 'A quality-minded organisation' : 'Service through innovation'}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="profile-approval-callout">
        <strong>Core values</strong>
        <p>A formal core-values statement was not found on SSEB’s current website. This section is omitted pending company approval.</p>
      </div>
    </div>
  )
}
