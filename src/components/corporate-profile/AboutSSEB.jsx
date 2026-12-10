import { FaCheck } from 'react-icons/fa'

const expertise = [
  'Earth-fill, rock-fill and concrete dams',
  'Tunnels, canals and water-line works',
  'Hydro-mechanical and electro-mechanical equipment',
  'Civil, mechanical and electrical infrastructure',
  'Design, manufacture, supply and site erection',
  'Testing and commissioning of connected systems',
]

export default function AboutSSEB() {
  return (
    <div className="profile-about">
      <div className="profile-about__lead">
        <p className="profile-eyebrow">Company background</p>
        <h2>Engineering and construction for essential infrastructure.</h2>
        <p>
          Sree Saravana Engineering Bhavani Private Limited describes its work in construction,
          engineering procurement and construction, and the delivery of associated civil,
          mechanical and electrical works.
        </p>
      </div>
      <div className="profile-about__image">
        <img
          src="/assets/img/completed_projects/amaravathy/sseb-amaravthy-dam-penstock.jpg"
          alt="Penstock works at an SSEB project"
        />
      </div>
      <div className="profile-about__expertise">
        <h2>Areas of engineering expertise</h2>
        <ul>
          {expertise.map((item) => <li key={item}><FaCheck aria-hidden="true" />{item}</li>)}
        </ul>
      </div>
      <p className="profile-source-note">
        Summarised from SSEB’s published Company Profile. Specific scope is project dependent.
      </p>
    </div>
  )
}
