import { FaCheck } from 'react-icons/fa'
import AnniversaryBadge from '../AnniversaryBadge'

export const companyCapabilities = [
  'Hydro power projects (EPC)',
  'Thermal power projects (EPC)',
  'Solar power plant (EPC)',
  'Dam and irrigation projects',
  'Industrial building projects',
  'Road and infrastructure projects',
]

const deliveryStages = [
  'Design and engineering',
  'Manufacture and fabrication',
  'Supply and installation',
  'Erection and testing',
  'Commissioning',
]

export const companyProfileParagraphs = [
  <>
    <strong>Sree Saravana Engineering Bhavani Private Limited (SSEB)</strong> has contributed
    substantially and creditably in providing expertise in construction field such as earth fill,
    rock fill and concrete Dams and Tunnels, and Engineering Procurement Construction (EPC) which
    includes Civil, Mechanical and Electrical works, Design, Manufacture, Supply, Erection, Testing
    and Commissioning of Hydro Mechanical &amp; Electro Mechanical equipment’s such as steel liner
    and Penstock, Water line pipes (more than 1meter to 3meters) Turbine, Generator, Excitation
    System, LCU Panel, Indoor Electrical Control Panels, Outdoor Substation and connected Electrical
    &amp; Mechanical Works and thus SSEB has fulfilling India’s ever increasing need for
    hydroelectric power Projects, Solar Power Plant (EPC), Road &amp; Infrastructure Projects.
  </>,
  <>
    The SSEB group has served to the nation for the past 45 years, uniquely poised to attain
    leadership position. The organization is expertise in the Hydro Power Generation field,
    Civil, Mechanical &amp; Electrical Infrastructure Projects. M/s SSEB has constructing Thermal
    and Hydro Power Projects across the country. M/s .SSEB is fast emerging as one of the leading
    Government Sector Power Developers in India with 1 MW to 500 MW Power Sector units
  </>,
  <>
    Sree Saravana Engineering Bhavani is loyal in providing the best client service to all its
    clients. With the assistance and support of our diligent team, we have served our clients in
    the best possible manner and completed the ordered consignments within the given time. Apart
    from ensuring the on-time delivery of goods in line with strict quality, engineering standards
    of clients and safety for all. We also try to provide the highest quality of customer support
    to all our valuable clients.
  </>,
  <>
    With strong commitment towards customer satisfaction, we exercise quality and technology at
    the core to achieve it since the inception. We act as a solution provider for the demands of
    today’s applications and needs. Our industry is well equipped with the most modern equipment’s
    and assessment facilities to ensure quality at every stage. Our six units have been established
    to provide round the clock service to the clients. We provide hygienic and safety environment
    to all in the all facilities. Over the years the missionary goal and focus of the management
    under the visionary leadership of our managing director Dr.P.Venkatachalam had made us known
    for product merits and superior quality. As a professionally managed organization we look
    forward to the new millennium with the passion to work for the land where we were born.
  </>,
  <>
    The engineering works are carried out in our own fabrication unit which has state of the art
    facilities that helps us accomplish every project we undertake impeccably. We have always
    believed in teamwork, perfection and dedication in our service. We are looking at providing
    the best service to our clients both in quality and time.
  </>,
]

export default function CompanyProfilePage() {
  return (
    <div className="profile-company">
      <div className="profile-company__intro">
        <div>
          <p className="profile-eyebrow">Company profile · Established 1981</p>
          <h2>Engineering, construction and project delivery.</h2>
        </div>
        <div className="profile-company__anniversary">
          <AnniversaryBadge />
          <strong>45 years in business</strong>
        </div>
      </div>

      <figure className="profile-company__photo">
        <img
          src="/assets/img/slider/Amaravathy_dam_sseb.jpg"
          alt="Amaravathy Dam hydro project from SSEB's home-page hero slider"
        />
        <figcaption>Amaravathy Dam Hydro Project</figcaption>
      </figure>

      <div className="profile-company__copy">
        {companyProfileParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="profile-company__capabilities">
        <section>
          <p className="profile-eyebrow">Published business areas</p>
          <ul>
            {companyCapabilities.map((item) => (
              <li key={item}><FaCheck aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </section>
        <section className="profile-company__delivery">
          <p className="profile-eyebrow">Delivery stages described</p>
          <ol>
            {deliveryStages.map((stage, index) => (
              <li key={stage}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{stage}</strong>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <p className="profile-source-note">
        Company narrative reproduced from the published website profile. Claims about current
        facilities, scale and certification status should be confirmed with SSEB before external use.
      </p>
    </div>
  )
}
