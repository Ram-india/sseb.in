import { FaCheck } from 'react-icons/fa'

const objectives = [
  'Enhanced customer satisfaction & Employee motivation and empowerment.',
  'Continual growth with a vision to be leading global engineering company.',
  'To deliver products and services confirming to applicable regulations and international standards to satisfy customer needs.',
  'To work across the organization for continual improvement of projects and services through effective implementation of quality management system.',
]

const practices = [
  'For over 30 years, SSEB., has achieved an impeccable safety history. We believe that it is essential to perform work in the safest manner possible, consistent with good construction practices. To fulfill the requirements of this policy, an organized and effective safety and health program is carried out at each location where work is performed.',
  'Accidents are prevented through proper planning, training and a cooperative effort in all areas of operations. To prevent death, injury, occupational illness and hazards to our employees and the public, we have established an ongoing safety and health program.',
  'In addition, we ensure that each employee is well trained for the work he or she performs. Company-wide employee training is conducted on a quarterly basis, and employees also receive seasonal training in equipment operation and safety procedures.',
  'Onsite safety meetings are held every Monday morning. SSEB has employed an independent safety consultant to conduct random safety inspections at each jobsite. Further, subcontractors are required to submit a Job Safety Analysis prior to beginning work.',
  'Our safety program is continually updated by our Safety Coordinator to ensure that we meet or exceed our company standards. Our Workers Compensation multiplier is consistently below .90, and currently .86, and we have qualified for cost containment every year for the past five years.',
]

export default function QualityCommitment() {
  return (
    <section>
      <div className="profile-quality__policy">
        <div>
          <p className="profile-eyebrow">Quality policy</p>
          <h2>Continuous improvement. Customer satisfaction.</h2>
          <p>We shall comply with the requirements and continually improve the quality management system with the following objectives:</p>
        </div>
        <ul className="profile-quality__objectives">{objectives.map((item) => <li key={item}><FaCheck aria-hidden="true" /><span>{item}</span></li>)}</ul>
      </div>

      <p className="profile-source-note">
        The entire company is committed to work for continuous improvement in project quality for achieving maximum customer satisfaction.
      </p>

      <div className="profile-quality__safety">
        <p className="profile-eyebrow">Safety commitment</p>
        <h2>“Our goal is to have an injury-free work place.”</h2>
        <p>Our goal is to have an injury-free work place — a goal that requires 100% involvement from each member of our team.</p>
        <ul>{practices.map((item) => <li key={item}><FaCheck aria-hidden="true" /><span>{item}</span></li>)}</ul>
      </div>

      <figure className="profile-quality__certificate">
        <img src="/assets/img/ISO.jpg" alt="ISO 9001:2008 certificate displayed on SSEB’s website" />
        <figcaption>ISO 9001:2008 certificate shown on the company website; current validity and scope require confirmation.</figcaption>
      </figure>

      <div className="profile-approval-callout">
        <strong>Certification and safety details require confirmation</strong>
        <p>The safety and compensation figures above are reproduced from SSEB’s published Safety page and should be reconfirmed before external use.</p>
      </div>
    </section>
  )
}
