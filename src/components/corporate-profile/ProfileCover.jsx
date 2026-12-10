import { FaArrowDown } from 'react-icons/fa'
import AnniversaryBadge from '../AnniversaryBadge'

export default function ProfileCover() {
  const moveToOverview = () => {
    document.getElementById('page-2')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="profile-cover">
      <img
        className="profile-cover__image"
        src="/assets/img/slider/sseb_slider.jpg"
        alt="Bhavani Barrage-I hydro electric project, featured in SSEB's home-page hero slider"
      />
      <div className="profile-cover__overlay" />
      <header className="profile-cover__top">
        <img src="/assets/img/sseb_logo_1.png" alt="SSEB logo" />
        <div className="profile-cover__anniversary">
          <AnniversaryBadge compact onDark />
          <span>45 years in business</span>
        </div>
      </header>
      <div className="profile-cover__main">
        <h1>Sree Saravana<br />Engineering Bhavani<br /><span>Private Limited</span></h1>
        <p>
          Engineering, construction and infrastructure works across power, water resources and
          public development.
        </p>
      </div>
      <div className="profile-cover__bottom">
        <span>Bhavani · Tamil Nadu · India</span>
        <span>45th anniversary edition · {new Date().getFullYear()}</span>
      </div>
      <button type="button" className="profile-cover__continue no-print" onClick={moveToOverview}>
        Explore profile <FaArrowDown aria-hidden="true" />
      </button>
    </div>
  )
}
