import { FaBolt, FaBuilding, FaRoad, FaWater } from 'react-icons/fa'

const sectors = [
  { title: 'Power generation', text: 'Hydro, thermal and solar power projects.', Icon: FaBolt },
  { title: 'Water resources', text: 'Dams, reservoirs, canals and irrigation works.', Icon: FaWater },
  { title: 'Public infrastructure', text: 'Roads, drainage and civic infrastructure projects.', Icon: FaRoad },
  { title: 'Industrial & institutional', text: 'Industrial buildings and public facilities.', Icon: FaBuilding },
]

export default function Industries() {
  return (
    <div className="profile-industries">
      <div className="profile-industries__intro">
        <p className="profile-eyebrow">Industries & sectors</p>
        <h2>Supporting essential infrastructure.</h2>
        <p>These sectors are reflected in SSEB’s published services and project portfolio.</p>
      </div>
      <div className="profile-industry-grid">
        {sectors.map(({ title, text, Icon }, index) => (
          <article className="profile-industry-card" key={title}>
            <span className="profile-industry-card__number">{String(index + 1).padStart(2, '0')}</span>
            <span className="profile-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <figure className="profile-industry-photo">
        <img src="/assets/img/on_going_projects/BOOTHATHANKETU-POWER-HOUSE-SSEB.jpg" alt="Power house project photograph" />
        <figcaption>Hydro power project photograph · SSEB portfolio</figcaption>
      </figure>
    </div>
  )
}
