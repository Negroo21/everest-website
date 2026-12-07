import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero, Reveal } from '../components/common'
import { siteConfig } from '../config/siteConfig'
import { imageUrl } from '../data/services'
import { content } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'

export default function Contact() {
  const whatsapp = siteConfig.whatsapp.replace(/\D/g, '')
  const { copy } = useLanguage()
  const contact = copy.contact

  return <>
    <PageHero eyebrow={contact.heroEyebrow} title={contact.heroTitle} text={contact.heroText} image={imageUrl(content.images.contactHero, 1800)} compact />
    <section className="section contact-section">
      <div className="wrap contact-overview">
        <Reveal>
          <div className="contact-overview-heading">
            <span className="eyebrow">{contact.eyebrow}</span>
            <h2>{contact.title}</h2>
            <p className="contact-lead">{contact.intro}</p>
          </div>
        </Reveal>
        <div className="contact-card-grid">
          <Reveal><a className="contact-card" href={`tel:${siteConfig.phone.replace(/ /g, '')}`}><span className="contact-card-icon"><Phone size={19} /></span><span><small>{contact.call}</small><strong dir="ltr">{siteConfig.phone}</strong></span></a></Reveal>
          <Reveal><a className="contact-card" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><span className="contact-card-icon"><MessageCircle size={19} /></span><span><small>{contact.whatsapp}</small><strong dir="ltr">{siteConfig.whatsapp}</strong></span></a></Reveal>
          <Reveal><a className="contact-card" href={`mailto:${siteConfig.email}`}><span className="contact-card-icon"><Mail size={19} /></span><span><small>{contact.email}</small><strong dir="ltr">{siteConfig.email}</strong></span></a></Reveal>
          <Reveal><a className="contact-card" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer"><span className="contact-card-icon"><MapPin size={19} /></span><span><small>{contact.office}</small><strong>{contact.address}</strong></span></a></Reveal>
          <Reveal><div className="contact-card"><span className="contact-card-icon"><Clock3 size={19} /></span><span><small>{contact.hours}</small><strong>{contact.workHours}</strong></span></div></Reveal>
        </div>
      </div>
    </section>
    <section className="map-section">
      <div className="wrap map-content">
        <div className="map-placeholder"><MapPin size={25} /><div><h3>{contact.mapTitle}</h3><p>{contact.address}</p></div><a target="_blank" rel="noopener noreferrer" href={siteConfig.mapUrl}>{contact.mapButton} <span>&#8599;</span></a></div>
        <div className="office-map"><iframe title={`${contact.mapTitle} - ${contact.address}`} src="https://maps.google.com/maps?q=26.0915358%2C43.9935266&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div>
    </section>
  </>
}
