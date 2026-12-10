export default function ProfileHeader({ pageNumber, totalPages, title }) {
  return (
    <header className="profile-page-header">
      <div className="profile-page-header__brand">
        <img src="/assets/img/sseb_logo_1.png" alt="SSEB" />
        <span>Sree Saravana Engineering Bhavani Pvt. Ltd.</span>
      </div>
      <div className="profile-page-header__title">
        <span>{String(pageNumber).padStart(2, '0')} / {totalPages}</span>
        <h1 className={title.length > 72 ? 'is-long' : title.length > 45 ? 'is-medium' : 'is-short'}>
          {title}
        </h1>
      </div>
      <span className="profile-page-header__rule" />
    </header>
  )
}
