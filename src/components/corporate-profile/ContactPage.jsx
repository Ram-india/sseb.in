import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import {
  FaEnvelope,
  FaGlobe,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from 'react-icons/fa'
import { contact } from '../../data/site'

const websiteUrl = 'https://sseb.in/'
const linkedInUrl = 'https://www.linkedin.com/company/sseb-india/'

export default function ContactPage() {
  const [qrCode, setQrCode] = useState('')
  const [qrError, setQrError] = useState(false)

  useEffect(() => {
    let active = true
    QRCode.toDataURL(websiteUrl, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 240,
      color: { dark: '#0c1b2a', light: '#ffffff' },
    }).then((dataUrl) => {
      if (active) setQrCode(dataUrl)
    }).catch(() => {
      if (active) setQrError(true)
    })

    return () => { active = false }
  }, [])

  return (
    <div className="profile-contact">
      <div className="profile-contact__banner">
        <p className="profile-eyebrow">Business enquiries</p>
        <h2>Let’s build what matters.</h2>
        <p>Contact SSEB for engineering and infrastructure enquiries.</p>
      </div>
      <div className="profile-contact__layout">
        <div className="profile-contact__details">
          <div><FaMapMarkerAlt aria-hidden="true" /><p><span>Address listed on website</span><strong>{contact.addressLine1}<br />{contact.addressLine2}</strong></p></div>
          <div><FaPhone aria-hidden="true" /><p><span>Telephone</span><a href={contact.phoneHref}>{contact.phone}</a></p></div>
          <div><FaEnvelope aria-hidden="true" /><p><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></p></div>
          <div><FaGlobe aria-hidden="true" /><p><span>Website</span><a href={websiteUrl}>{websiteUrl}</a></p></div>
          <div><FaLinkedin aria-hidden="true" /><p><span>LinkedIn</span><a href={linkedInUrl}>SSEB on LinkedIn</a></p></div>
        </div>
        <a className="profile-contact__qr" href={websiteUrl} aria-label="Visit sseb.in using the QR code">
          {qrCode ? (
            <img src={qrCode} alt="QR code linking to SSEB's official website" />
          ) : (
            <span className="profile-contact__qr-placeholder" role="status">
              {qrError ? 'QR code unavailable' : 'Preparing QR code'}
            </span>
          )}
          <span>Scan to visit <strong>sseb.in</strong></span>
          {qrError && <small>Use the website link shown on this page.</small>}
        </a>
      </div>
      <div className="profile-contact__closing">
        <img src="/assets/img/sseb_logo_1.png" alt="SSEB logo" />
        <p>Sree Saravana Engineering Bhavani Private Limited</p>
      </div>
      <p className="profile-source-note">
        Please confirm contact details, current certification status and facility information before
        external circulation. A formal core-values statement and approved corporate tagline were not
        found on the website.
      </p>
    </div>
  )
}
