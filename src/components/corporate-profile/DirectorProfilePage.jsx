const honours = [
  'The Academy of Universal Global Peace has awarded the degree of "DOCTOR OF SOCIAL WORKS" (HONORIS CAUSA)',
  'The New International Christian Advanced Academy has awarded "LIFE TIME ACHIEVEMENT AWARD".',
  'The Royal Academy of Global Peace American Higher Educational Academy has awarded to our beloved Chairman cum Managing Director Dr.P.Venkatachalam the "INTERNATIONAL ACADEMY AWARD".',
  'He is the recipient of many awards and honors. The most prestigious award of which is the “BEST CUSTOMERS SATISFACTION AWARD”, conferred to him by the Chennai Friends Cultural Academy.',
  'He has also been receiving “OUTSTANDING NATIONAL CITIZEN AWARD” given by National Citizens Club, New Delhi.',
  'He has been awarded with the "THOZIL CHEMMAL AWARD" for being one of the top businessmen of Tamil Nadu.',
]

export default function DirectorProfilePage() {
  return (
    <div className="profile-director">
      <div className="profile-director__lead">
        <figure className="profile-director__portrait">
          <img
            src="/assets/img/chairman.jpg"
            alt="Dr. P. Venkatachalam, Chairman and Managing Director of SSEB"
          />
          <figcaption>Dr. P. Venkatachalam</figcaption>
        </figure>
        <div>
          <p className="profile-eyebrow">Leadership</p>
          <h2>Dr. P. Venkatachalam</h2>
          <p className="profile-director__role">Chairman and Managing Director</p>
          <p>
            Dr.P.Venkatachalam is the Chairman and Managing Director of the Board of Sree Saravana
            Engineering Bhavani Private Limited. Mrs.Poongodi Venkatachalam is the co-founder of
            M/S.SSEB Private Limited. He is a born fighter. He battled adversity in his childhood.
          </p>
          <p>
            M/S SSEB Private limited is South India’s largest to undertake Government Construction
            activites and Hydro Power Projects(EPC) in all over India and across the globe.
          </p>
        </div>
      </div>

      <section className="profile-director__honours">
        <h3>Awards and honours</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Award / recognition</th>
            </tr>
          </thead>
          <tbody>
            {honours.map((honour, index) => (
              <tr key={honour}>
                <th scope="row">{String(index + 1).padStart(2, '0')}</th>
                <td>{honour}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <p className="profile-source-note">
        Biography and award descriptions reproduced from SSEB’s published Director Profile.
      </p>
    </div>
  )
}
