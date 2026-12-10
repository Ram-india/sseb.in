import { FaCheck, FaCog, FaIndustry, FaPlug, FaWater } from 'react-icons/fa'

const equipment = [
  'Steel liners and penstocks',
  'Water-line pipes',
  'Turbines and generators',
  'Excitation systems',
  'LCU and electrical control panels',
  'Outdoor substations and connected works',
]

const stages = ['Design', 'Manufacture', 'Supply', 'Erection', 'Testing', 'Commissioning']

export default function Capabilities() {
  return (
    <div className="profile-capabilities">
      <div className="profile-capabilities__lead">
        <p className="profile-eyebrow">Engineering capabilities</p>
        <h2>Connected disciplines. A complete delivery sequence.</h2>
        <p>
          SSEB describes EPC works spanning civil, mechanical and electrical disciplines, with
          equipment manufacture, site erection and commissioning activities.
        </p>
      </div>
      <div className="profile-discipline-grid">
        <article><span className="profile-icon"><FaWater aria-hidden="true" /></span><h3>Civil</h3><p>Dams, tunnels, canals, foundations and related infrastructure.</p></article>
        <article><span className="profile-icon"><FaCog aria-hidden="true" /></span><h3>Mechanical</h3><p>Hydro-mechanical equipment, steelwork, penstocks and erection.</p></article>
        <article><span className="profile-icon"><FaPlug aria-hidden="true" /></span><h3>Electrical</h3><p>Generators, control systems, panels, substations and connected works.</p></article>
      </div>
      <div className="profile-equipment">
        <div className="profile-equipment__heading">
          <FaIndustry aria-hidden="true" />
          <div><p className="profile-eyebrow">Company profile lists</p><h3>Equipment & systems</h3></div>
        </div>
        <ul>{equipment.map((item) => <li key={item}><FaCheck aria-hidden="true" />{item}</li>)}</ul>
      </div>
      <div className="profile-process" aria-label="Project delivery sequence">
        {stages.map((stage, index) => (
          <div className="profile-process__step" key={stage}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{stage}</strong>
          </div>
        ))}
      </div>
      <p className="profile-source-note">Equipment and delivery stages are summarised from the Company Profile page.</p>
    </div>
  )
}
