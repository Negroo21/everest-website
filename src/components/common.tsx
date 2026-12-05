import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUp, Menu, X, ChevronRight, Phone, MessageCircle, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation } from '../data/navigation'
import { siteArabic as ar } from '../data/siteArabic'
import { siteConfig } from '../config/siteConfig'

export function Button({ children, to, variant = 'dark', className = '' }: { children: React.ReactNode; to: string; variant?: 'dark'|'light'|'outline'; className?: string }) {
  return <Link to={to} className={`button button-${variant} ${className}`}>{children}<ArrowRight size={17}/></Link>
}
export function BackToTop() {
  const [visible, setVisible] = useState(false), reduce = useReducedMotion()
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 320)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <button type="button" className={`back-to-top ${visible ? 'is-visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })} aria-label="العودة إلى أعلى الصفحة" aria-hidden={!visible} tabIndex={visible ? 0 : -1}><ArrowUp size={20} aria-hidden="true"/></button>
}
export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return <motion.div className={className} initial={{ opacity: 0, y: 20, scale: .99 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .72, delay, ease: [.22,1,.36,1] }}>{children}</motion.div>
}
export function SectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={`section-heading ${center ? 'center' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}
export function Navbar() {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false), loc = useLocation(), reduce = useReducedMotion()
  useEffect(() => {
    setOpen(false)
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const next = window.scrollY > 20
        setScrolled(current => current === next ? current : next)
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => { window.removeEventListener('scroll', update); if (frame) window.cancelAnimationFrame(frame) }
  }, [loc.pathname])
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])
  return <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-open' : ''}`}><div className="nav-inner wrap">
    <Link className="brand" to="/" aria-label={`${ar.brand} — الرئيسية`}><img className="brand-logo brand-logo-white" src={`${import.meta.env.BASE_URL}images/everest-logo-white.png`} alt="EVEREST CONSTRUCTION"/><img className="brand-logo brand-logo-color" src={`${import.meta.env.BASE_URL}images/everest-logo-color.png`} alt="EVEREST CONSTRUCTION"/></Link>
    <nav className="desktop-nav" aria-label="التنقل الرئيسي">{navigation.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'}>{n.label}</NavLink>)}</nav>
    <Button to="/contact" className="nav-cta">تواصل معنا</Button>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'إغلاق القائمة':'فتح القائمة'} aria-expanded={open} aria-controls="mobile-navigation">{open?<X/>:<Menu/>}</button>
  </div><AnimatePresence>{open&&<motion.div id="mobile-navigation" className="mobile-nav" dir="rtl" initial={reduce?false:{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={reduce?undefined:{opacity:0,y:-8}} transition={{duration:reduce?0:.22,ease:[.22,1,.36,1]}}>{navigation.map((n,i)=><motion.div key={n.to} initial={reduce?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.28,delay:reduce?0:i*.045,ease:[.22,1,.36,1]}}><NavLink to={n.to} end={n.to==='/'} onClick={()=>setOpen(false)}>{n.label}<ChevronRight size={18}/></NavLink></motion.div>)}<Button to="/contact">تواصل معنا</Button></motion.div>}</AnimatePresence></header>
}
export function Footer() {
  const socials = [
    { name: 'Facebook', href: 'https://www.facebook.com/share/1LPA6FYC5n/?mibextid=wwXIfr', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.3H7v3.2h2.7V21h3.7Z"/></svg> },
    { name: 'Instagram', href: 'https://www.instagram.com/everest_ksa?evlk=MXN1bjA0MHpueHIxaw%3D%3D&utm_source=qr', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle className="social-icon-dot" cx="17.7" cy="6.7" r="1"/></svg> },
    { name: 'TikTok', href: 'https://www.tiktok.com/@everest_ksa?_r=1&_t=ZS-9BxL9SgZRBg', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 8.4a7.4 7.4 0 0 1-4.5-1.5v7.3a5.8 5.8 0 1 1-5-5.7v3.2a2.7 2.7 0 1 0 1.9 2.6V2.5h3.1c.3 2.2 2 4 4.5 4.3v1.6Z"/></svg> },
    { name: 'Snapchat', href: 'https://snapchat.com/t/9ZJ89nkC', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.1c-2.4 0-4 1.8-4 4.4 0 .8.1 1.7.2 2.4-.5.4-1.3.5-1.8.1-.5-.3-1-.2-1.2.3-.2.5.2.9.8 1.1.5.2 1 .5 1.3.9-.7 1.4-1.7 2.3-3.1 2.8-.5.2-.6.7-.2 1 .4.3 1.2.4 1.8.5.2.7.7 1 1.6.8.7-.2 1.4-.1 2 .3.8.6 1.6 1.1 2.6 1.1s1.8-.5 2.6-1.1c.6-.4 1.3-.5 2-.3.9.2 1.4-.1 1.6-.8.6-.1 1.4-.2 1.8-.5.4-.3.3-.8-.2-1-1.4-.5-2.4-1.4-3.1-2.8.3-.4.8-.7 1.3-.9.6-.2 1-.6.8-1.1-.2-.5-.7-.6-1.2-.3-.5.4-1.3.3-1.8-.1.1-.7.2-1.6.2-2.4 0-2.6-1.6-4.4-4-4.4Z"/></svg> },
    { name: 'X', href: 'https://x.com/everestc50571?s=11', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg> },
  ]
  return <footer className="footer" dir="rtl">
    <div className="wrap footer-grid">
      <div className="footer-about">
        <Link className="brand footer-brand" to="/" aria-label={ar.brand}><img src={`${import.meta.env.BASE_URL}images/everest-logo-white.png`} alt="EVEREST CONSTRUCTION"/></Link>
        <p>{ar.footer.description}</p>
        <div className="footer-socials" aria-label="حسابات إيفرست على منصات التواصل الاجتماعي">
          {socials.map(s=><a key={s.name} className={`footer-social-link social-${s.name.toLowerCase()}`} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>{s.icon}</a>)}
        </div>
      </div>
      <nav className="footer-links" aria-label={ar.footer.explore}>
        <h4>{ar.footer.explore}</h4>
        {navigation.map(n=><Link key={n.to} to={n.to}>{n.label}</Link>)}
      </nav>
      <div className="footer-contact">
        <h4>{ar.footer.contact}</h4>
        <a className="footer-contact-item" href={`tel:${siteConfig.phone.replace(/ /g,'')}`}><span><Phone size={17}/></span><span><small>{ar.contact.call}</small><bdi>{siteConfig.phone}</bdi></span></a>
        <a className="footer-contact-item" href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g,'')}`}><span><MessageCircle size={17}/></span><span><small>{ar.contact.whatsapp}</small><bdi>{siteConfig.whatsapp}</bdi></span></a>
        <a className="footer-contact-item" href={`mailto:${siteConfig.email}`}><span><Mail size={17}/></span><span><small>{ar.contact.email}</small><bdi dir="ltr">{siteConfig.email}</bdi></span></a>
        <a className="footer-contact-item footer-address" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`${siteConfig.address} — عرض الموقع على خرائط Google`}><span><MapPin size={17}/></span><span>{siteConfig.address}</span></a>
      </div>
    </div>
    <div className="wrap footer-bottom">
      <span>جميع الحقوق محفوظة لمؤسسة إيڤرست كونستركشن للمقاولات العامة. © 2026</span>
      <span className="footer-credit">صُمم بواسطة: <a href="https://linktr.ee/mostafanasserelnaggar" target="_blank" rel="noopener noreferrer">Mostafa EL-Naggar</a></span>
    </div>
  </footer>
}
export function PageHero({ eyebrow, title, text, image, compact = false }: { eyebrow: string; title: string; text: string; image: string; compact?: boolean }) {
 const reduce = useReducedMotion()
 return <section className={`page-hero ${compact?'compact':''}`} style={{backgroundImage:`linear-gradient(270deg,rgba(11,31,56,.9),rgba(11,31,56,.42)),url(${image})`}}><motion.div className="wrap page-hero-content" initial={reduce?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.7,ease:[.22,1,.36,1]}}><span className="eyebrow light-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p><div className="breadcrumb"><Link to="/">الرئيسية</Link><ChevronRight size={14}/><span>{eyebrow}</span></div></motion.div></section>
}
export function CTA({copy=ar.home}:{copy?:{ctaEyebrow:string;ctaTitle:string;ctaText:string;ctaButton:string}}) { return <section className="cta"><Reveal className="wrap"><div className="cta-inner"><div><span className="eyebrow light-eyebrow">{copy.ctaEyebrow}</span><h2>{copy.ctaTitle}</h2><p>{copy.ctaText}</p></div><Button to="/contact" variant="light">{copy.ctaButton}</Button></div></Reveal></section> }
export function ScrollCue({label='اكتشف المزيد'}:{label?:string}) { return <a href="#intro" className="scroll-cue"><span>{label}</span><ArrowDown size={15}/></a> }
