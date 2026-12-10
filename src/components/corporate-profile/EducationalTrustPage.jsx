const institutions = [
  'Shree Venkateshwara Hi-Tech Engineering College',
  'Shree Venkateshwara Hi-Tech Polytechnic College',
  'Shree Venkateshwara College of Paramedical Sciences',
  'Shree Venkateshwara College of Nursing',
  'Shree Venkateshwara College of Arts & Science',
  'Sri Venkateshwara Vidhyalayaa Matriculation School',
  'Sri Venkateshwara Vidhyalayaa Higher Secondary School',
  'Sri Venkateshwara Vidhyalayaa Teacher Training Institute',
  'Sri Venkateshwara Vidhyalayaa College of Education',
  'Sri Venkateshwara Vidhyalayaa International (CBSE)',
  'Sri Venkateshwara Vidhyalayaa Montessori, Gobichettipalayam',
  'Sri Venkateshwara Vidhyalayaa Montessori, Erode District',
  'Sri Venkateshwara Vidhyalayaa Nursery & Primary, Kavindapadi',
  'Veena Vidhyalayaa Nursery & Primary School, Vellankovil',
]

export default function EducationalTrustPage() {
  return (
    <div className="profile-trust">
      <div className="profile-trust__intro">
        <p className="profile-eyebrow">Education and community</p>
        <h2>Sri Venkateshwara Educational &amp; Charitable Trust</h2>
        <p>
          SSEB’s published Educational Trust page identifies Dr. P. Venkatachalam as Chairman
          and Managing Director of Sri Venkateshwara Educational &amp; Charitable Trust and
          Sri Venkateshwara Vidhya Mandir Trust, based in Gobichettipalayam, Erode District,
          Tamil Nadu.
        </p>
      </div>

      <div className="profile-trust__gallery">
        <figure>
          <img
            src="/assets/img/edu_trust/sri-venkateshwara-educational-trust-sseb-venkatachalam.jpg"
            alt="Sri Venkateshwara Educational and Charitable Trust"
          />
          <figcaption>Sri Venkateshwara Educational &amp; Charitable Trust</figcaption>
        </figure>
        <figure>
          <img
            src="/assets/img/edu_trust/sri-venkateshwara-group-of-institutions.jpg"
            alt="Sri Venkateshwara Group of Institutions"
            loading="lazy"
          />
          <figcaption>Sri Venkateshwara Group of Institutions</figcaption>
        </figure>
      </div>

      <section className="profile-trust__institutions">
        <p className="profile-eyebrow">Published institution list</p>
        <h3>Group of educational institutions</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Educational institution</th>
            </tr>
          </thead>
          <tbody>
            {institutions.map((institution, index) => (
              <tr key={institution}>
                <th scope="row">{String(index + 1).padStart(2, '0')}</th>
                <td>{institution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <p className="profile-source-note">
        Institution names and trust information are summarised from SSEB’s published Educational
        Trust page. Institution names are retained as listed; current operation and affiliations
        should be confirmed with the trust.
      </p>
    </div>
  )
}
