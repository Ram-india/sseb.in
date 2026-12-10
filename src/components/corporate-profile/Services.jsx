import {
  FaBolt,
  FaBuilding,
  FaRoad,
  FaSun,
  FaWater,
} from 'react-icons/fa'

const services = [
  { title: 'Hydro power EPC', Icon: FaWater, detail: 'Hydro power generation projects and associated EPC works.' },
  { title: 'Thermal power EPC', Icon: FaBolt, detail: 'Thermal power project construction and associated works.' },
  { title: 'Solar power EPC', Icon: FaSun, detail: 'Solar power plant engineering, procurement and construction.' },
  { title: 'Dams & irrigation', Icon: FaWater, detail: 'Dam, reservoir, canal and irrigation project works.' },
  { title: 'Industrial buildings', Icon: FaBuilding, detail: 'Industrial building construction and associated infrastructure.' },
  { title: 'Roads & infrastructure', Icon: FaRoad, detail: 'Road and infrastructure development works.' },
]

export default function Services() {
  return (
    <div className="profile-services">
      <div className="profile-services__intro">
        <p className="profile-eyebrow">Our services</p>
        <h2>Engineering and construction services.</h2>
        <p>Service areas identified in SSEB’s published company profile.</p>
      </div>
      <div className="profile-service-grid">
        {services.map(({ title, Icon, detail }, index) => (
          <article className="profile-service-card" key={title}>
            <span className="profile-service-card__number">{String(index + 1).padStart(2, '0')}</span>
            <span className="profile-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <div className="profile-services__note">
        Project scope varies by contract and client requirements. Services listed here reflect
        categories stated on the company website.
      </div>
    </div>
  )
}
