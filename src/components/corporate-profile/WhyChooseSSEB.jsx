import { FaCheck, FaClock, FaCogs, FaHandshake } from 'react-icons/fa'

const strengths = [
  {
    title: 'Established in 1981',
    detail: 'SSEB identifies 1981 as its year of establishment.',
    Icon: FaClock,
  },
  {
    title: 'Multi-discipline scope',
    detail: 'Civil, mechanical and electrical works are described in the company profile.',
    Icon: FaCogs,
  },
  {
    title: 'In-house fabrication',
    detail: 'The company states engineering works are carried out in its own fabrication unit.',
    Icon: FaCheck,
  },
  {
    title: 'Multiple delivery models',
    detail: 'SSEB describes participation in Design-Build and Design-Bid-Build project models.',
    Icon: FaHandshake,
  },
]

export default function WhyChooseSSEB() {
  return (
    <div className="profile-why">
      <div className="profile-why__intro">
        <p className="profile-eyebrow">Why partner with SSEB</p>
        <h2>Experience and capability, as described by SSEB.</h2>
        <p>These differentiators summarise information currently published on the company website.</p>
      </div>
      <div className="profile-why__grid">
        {strengths.map(({ title, detail, Icon }, index) => (
          <article className="profile-strength-card" key={title}>
            <span className="profile-strength-card__index">{String(index + 1).padStart(2, '0')}</span>
            <span className="profile-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <div className="profile-facilities">
        <div>
          <p className="profile-eyebrow">Facilities</p>
          <h3>Fabrication and assessment facilities</h3>
          <p>
            SSEB’s company profile refers to its own fabrication unit, modern equipment and
            assessment facilities. It also mentions six units established to provide round-the-clock
            service; confirm these details are current before use.
          </p>
        </div>
        <img src="/assets/img/completed_projects/bobba/sseb-bobba-power-project-penstock-pipes.jpg" alt="Penstock pipes shown in an SSEB project photograph" />
      </div>
      <p className="profile-source-note">
        Facility details are reproduced from the company profile and require current company confirmation.
      </p>
    </div>
  )
}
