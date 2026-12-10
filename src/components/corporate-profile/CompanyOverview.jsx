import { companyBlurb } from '../../data/site'

export default function CompanyOverview() {
  return (
    <div className="profile-overview">
      <div className="profile-overview__intro">
        <p className="profile-eyebrow">Established 1981 · Bhavani, Tamil Nadu</p>
        <h2>Engineering experience, built over time.</h2>
        <p>{companyBlurb}</p>
      </div>
      <figure className="profile-overview__photo">
        <img
          src="/assets/img/slider/Amaravathy_dam_sseb.jpg"
          alt="Amaravathy Dam hydro project, featured as the fifth image in SSEB's home-page hero slider"
        />
        <figcaption>Amaravathy Dam Hydro Project · SSEB home-page hero image</figcaption>
      </figure>
      <div className="profile-overview__bottom">
        <div>
          <p className="profile-eyebrow">Business overview</p>
          <h2>Multi-discipline project delivery</h2>
          <p>
            SSEB’s published profile describes civil, mechanical and electrical engineering
            services, with EPC work extending from design and manufacture through erection, testing
            and commissioning.
          </p>
        </div>
        <div className="profile-overview__facts">
          <div><strong>1981</strong><span>Established, according to company information</span></div>
          <div><strong>45 years</strong><span>Anniversary milestone represented on the website</span></div>
        </div>
      </div>
    </div>
  )
}
