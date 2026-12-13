import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUp, Menu, X, ChevronRight, Phone, MessageCircle, Mail, MapPin, Moon, Sun, Monitor } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation } from '../data/navigation'
import { siteConfig } from '../config/siteConfig'
import { useLanguage } from '../i18n/LanguageContext'
import { MOTION, transition } from '../motion'

export function Button({ children, to, variant = 'dark', className = '' }: { children: React.ReactNode; to: string; variant?: 'dark'|'light'|'outline'; className?: string }) {
  return <Link to={to} className={`button button-${variant} ${className}`}>{children}<ArrowRight size={17}/></Link>
}
export function BackToTop() {
  const [visible, setVisible] = useState(false), reduce = useReducedMotion()
  const { language } = useLanguage()
  const [footerVisible, setFooterVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 320)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0 })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])
  const isVisible = visible && !footerVisible
  return <button type="button" className={`back-to-top ${isVisible ? 'is-visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })} aria-label={language === 'ar' ? 'العودة إلى أعلى الصفحة' : 'Back to top'} aria-hidden={!isVisible} tabIndex={isVisible ? 0 : -1}><ArrowUp size={20} aria-hidden="true"/></button>
}
export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  // Keep content visible before observers run; motion is a progressive enhancement.
  return <motion.div className={className} initial={{ opacity: 0, y: MOTION.distance.reveal }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={transition(reduce, MOTION.duration.reveal, delay)}>{children}</motion.div>
}
export function SectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  const reduce = useReducedMotion()
  return <motion.div className={`section-heading ${center ? 'center' : ''}`} initial={reduce ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={transition(reduce, MOTION.duration.reveal)}><motion.span className="eyebrow" initial={reduce ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={transition(reduce, MOTION.duration.reveal)}>{eyebrow}</motion.span><motion.h2 initial={reduce ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={transition(reduce, MOTION.duration.reveal, .08)}>{title}</motion.h2>{text && <motion.p initial={reduce ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={transition(reduce, MOTION.duration.reveal, .16)}>{text}</motion.p>}</motion.div>
}
export function ThemeToggle() {
  const [preference, setPreference] = useState<'system' | 'light' | 'dark'>(() => {
    const saved = document.documentElement.dataset.themePreference
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  })
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const reduce = useReducedMotion()
  const { language } = useLanguage()

  useEffect(() => {
    const systemAppearance = window.matchMedia('(prefers-color-scheme: dark)')
    const savedPreference = () => {
      try { return window.localStorage.getItem('everest-theme') } catch { return null }
    }
    const applyTheme = (nextTheme: 'light' | 'dark') => {
      document.documentElement.dataset.theme = nextTheme
      document.documentElement.style.colorScheme = nextTheme
      setDark(nextTheme === 'dark')
    }
    const syncSystemPreference = () => {
      const saved = savedPreference()
      if (saved === 'dark' || saved === 'light' || document.documentElement.dataset.themePreference !== 'system') return
      const nextTheme = systemAppearance.matches ? 'dark' : 'light'
      applyTheme(nextTheme)
    }
    const syncSavedPreference = (event: StorageEvent) => {
      if (event.key !== 'everest-theme' && event.key !== null) return
      const saved = savedPreference()
      if (saved === 'dark' || saved === 'light') {
        document.documentElement.dataset.themePreference = saved
        setPreference(saved)
        applyTheme(saved)
      } else {
        document.documentElement.dataset.themePreference = 'system'
        setPreference('system')
        applyTheme(systemAppearance.matches ? 'dark' : 'light')
      }
    }

    syncSystemPreference()
    window.addEventListener('storage', syncSavedPreference)
    if (typeof systemAppearance.addEventListener === 'function') {
      systemAppearance.addEventListener('change', syncSystemPreference)
      return () => {
        systemAppearance.removeEventListener('change', syncSystemPreference)
        window.removeEventListener('storage', syncSavedPreference)
      }
    }
    systemAppearance.addListener(syncSystemPreference)
    return () => {
      systemAppearance.removeListener(syncSystemPreference)
      window.removeEventListener('storage', syncSavedPreference)
    }
  }, [])

  const toggle = () => {
    const nextPreference = preference === 'system' ? (dark ? 'light' : 'dark') : preference === 'light' ? 'dark' : 'system'
    const nextTheme = nextPreference === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : nextPreference
    document.documentElement.dataset.themePreference = nextPreference
    document.documentElement.dataset.theme = nextTheme
    document.documentElement.style.colorScheme = nextTheme
    try { window.localStorage.setItem('everest-theme', nextPreference) } catch { /* Keep the manual choice for this page session if storage is unavailable. */ }
    try { document.cookie = 'everest-theme=; path=/; max-age=0; samesite=lax' } catch { /* The cookie is only removed for compatibility with older versions. */ }
    setPreference(nextPreference)
    setDark(nextTheme === 'dark')
  }

  const modeName = preference === 'system' ? (language === 'ar' ? 'تلقائي' : 'System') : preference === 'dark' ? (language === 'ar' ? 'داكن' : 'Dark') : (language === 'ar' ? 'فاتح' : 'Light')
  const nextModeName = preference === 'system'
    ? (dark ? (language === 'ar' ? 'فاتح' : 'Light') : (language === 'ar' ? 'داكن' : 'Dark'))
    : preference === 'light' ? (language === 'ar' ? 'داكن' : 'Dark') : (language === 'ar' ? 'تلقائي' : 'System')
  return <button className={`theme-toggle ${preference === 'system' ? 'is-system' : dark ? 'is-dark' : 'is-light'}`} type="button" aria-label={language === 'ar' ? `المظهر الحالي: ${modeName}. التبديل إلى ${nextModeName}` : `Current theme: ${modeName}. Switch to ${nextModeName}`} title={language === 'ar' ? `المظهر: ${modeName}` : `Theme: ${modeName}`} onClick={toggle}>
    <span className="theme-toggle-track" aria-hidden="true">
      <motion.span className="theme-toggle-indicator" initial={false} animate={{ left: preference === 'system' ? 'calc(33.333% + 1px)' : preference === 'dark' ? 'calc(66.666% - 3px)' : '3px' }} transition={transition(reduce, MOTION.duration.standard)} whileTap={reduce ? undefined : { scale: .97}}/>
      <span className="theme-toggle-segment theme-toggle-sun"><Sun size={15} strokeWidth={1.8}/></span>
      <span className="theme-toggle-segment theme-toggle-moon"><Moon size={15} strokeWidth={1.8}/></span>
      <span className="theme-toggle-segment theme-toggle-system"><Monitor size={13} strokeWidth={1.8}/></span>
    </span>
  </button>
}
export function Navbar() {
  const [open, setOpen] = useState(false), loc = useLocation(), reduce = useReducedMotion()
  const { language, setLanguage, copy } = useLanguage()
  const navLabel = language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'
  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])
  return <header className={`navbar ${open ? 'menu-open' : ''}`}><div className="nav-inner wrap">
    <a className="brand" href={import.meta.env.BASE_URL} aria-label={`${copy.brand} — ${copy.nav[0]}`}><img className="brand-logo brand-logo-white" src={`${import.meta.env.BASE_URL}images/everest-logo-white.webp`} alt="EVEREST CONSTRUCTION"/><img className="brand-logo brand-logo-color" src={`${import.meta.env.BASE_URL}images/everest-logo-color.webp`} alt="EVEREST CONSTRUCTION"/></a>
    <nav className="desktop-nav" aria-label={navLabel}>{navigation.map((n,i)=><NavLink key={n.to} to={n.to} end={n.to==='/'}>{copy.nav[i]}</NavLink>)}</nav>
    <div className="nav-controls">
      <button className="language-toggle" type="button" onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')} aria-label={language === 'ar' ? `AR — تغيير اللغة إلى الإنجليزية` : 'EN — Change language to Arabic'}>{language.toUpperCase()}</button>
      <ThemeToggle/>
      <button className="menu-toggle" type="button" onClick={()=>setOpen(!open)} aria-label={open?(language==='ar'?'إغلاق القائمة':'Close menu'):(language==='ar'?'فتح القائمة':'Open menu')} aria-expanded={open} aria-controls="mobile-navigation">{open?<X/>:<Menu/>}</button>
    </div>
  </div><AnimatePresence>{open&&<motion.div id="mobile-navigation" className="mobile-nav" initial={reduce?false:{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={reduce?undefined:{opacity:0,y:-8}} transition={transition(reduce, MOTION.duration.standard)}>{navigation.map((n,i)=><motion.div key={n.to} initial={reduce?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} transition={transition(reduce, MOTION.duration.standard, i*MOTION.stagger.navigation)}><NavLink to={n.to} end={n.to==='/'} onClick={()=>setOpen(false)}>{copy.nav[i]}<ChevronRight size={18}/></NavLink></motion.div>)}</motion.div>}</AnimatePresence></header>
}
export function Footer() {
  const { language, copy } = useLanguage()
  const year = new Date().getFullYear()
  const socials = [
    { name: 'Facebook', href: 'https://www.facebook.com/share/1LPA6FYC5n/?mibextid=wwXIfr', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.3H7v3.2h2.7V21h3.7Z"/></svg> },
    { name: 'Instagram', href: 'https://www.instagram.com/everest_ksa?evlk=MXN1bjA0MHpueHIxaw%3D%3D&utm_source=qr', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle className="social-icon-dot" cx="17.7" cy="6.7" r="1"/></svg> },
    { name: 'TikTok', href: 'https://www.tiktok.com/@everest_ksa?_r=1&_t=ZS-9BxL9SgZRBg', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 8.4a7.4 7.4 0 0 1-4.5-1.5v7.3a5.8 5.8 0 1 1-5-5.7v3.2a2.7 2.7 0 1 0 1.9 2.6V2.5h3.1c.3 2.2 2 4 4.5 4.3v1.6Z"/></svg> },
    { name: 'Snapchat', href: 'https://snapchat.com/t/9ZJ89nkC', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.1c-2.4 0-4 1.8-4 4.4 0 .8.1 1.7.2 2.4-.5.4-1.3.5-1.8.1-.5-.3-1-.2-1.2.3-.2.5.2.9.8 1.1.5.2 1 .5 1.3.9-.7 1.4-1.7 2.3-3.1 2.8-.5.2-.6.7-.2 1 .4.3 1.2.4 1.8.5.2.7.7 1 1.6.8.7-.2 1.4-.1 2 .3.8.6 1.6 1.1 2.6 1.1s1.8-.5 2.6-1.1c.6-.4 1.3-.5 2-.3.9.2 1.4-.1 1.6-.8.6-.1 1.4-.2 1.8-.5.4-.3.3-.8-.2-1-1.4-.5-2.4-1.4-3.1-2.8.3-.4.8-.7 1.3-.9.6-.2 1-.6.8-1.1-.2-.5-.7-.6-1.2-.3-.5.4-1.3.3-1.8-.1.1-.7.2-1.6.2-2.4 0-2.6-1.6-4.4-4-4.4Z"/></svg> },
    { name: 'X', href: 'https://x.com/everestc50571?s=11', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg> },
  ]
  return <footer className="footer site-footer">
    <Reveal className="wrap footer-main-grid">
      <section className="footer-brand-column" aria-label={copy.brand}>
        <Link className="footer-brand" to="/" aria-label={`${copy.brand} — ${copy.nav[0]}`}>
          <img className="footer-logo-light" src={`${import.meta.env.BASE_URL}images/everest-logo-color.webp`} alt="EVEREST CONSTRUCTION"/>
          <img className="footer-logo-dark" src={`${import.meta.env.BASE_URL}images/everest-logo-white.webp`} alt="" aria-hidden="true"/>
        </Link>
        <p className="footer-description">{copy.footer.description}</p>
        <div className="footer-socials" aria-label={language === 'ar' ? 'حسابات إيفرست على منصات التواصل الاجتماعي' : 'Everest social media accounts'}>
          {socials.map(s=><a key={s.name} className={`footer-social-link social-${s.name.toLowerCase()}`} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>{s.icon}</a>)}
        </div>
      </section>
      <nav className="footer-column footer-links" aria-label={copy.footer.explore}>
        <h2>{copy.footer.explore}</h2>
        <ul>{navigation.map((n,i)=><li key={n.to}><Link to={n.to}>{copy.nav[i]}</Link></li>)}</ul>
      </nav>
      <section className="footer-column footer-contact" aria-labelledby="footer-contact-title">
        <h2 id="footer-contact-title">{copy.footer.contact}</h2>
        <a className="footer-contact-item" href={`tel:${siteConfig.phone.replace(/ /g,'')}`}><span className="footer-contact-icon"><Phone size={17}/></span><span><small>{copy.contact.call}</small><bdi>{siteConfig.phone}</bdi></span></a>
        <a className="footer-contact-item" href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer"><span className="footer-contact-icon"><MessageCircle size={17}/></span><span><small>{copy.contact.whatsapp}</small><bdi>{siteConfig.whatsapp}</bdi></span></a>
        <a className="footer-contact-item" href={`mailto:${siteConfig.email}`}><span className="footer-contact-icon"><Mail size={17}/></span><span><small>{copy.contact.email}</small><bdi dir="ltr">{siteConfig.email}</bdi></span></a>
        <a className="footer-contact-item footer-address" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`${copy.contact.address} — ${language === 'ar' ? 'عرض الموقع على خرائط Google' : 'View on Google Maps'}`}><span className="footer-contact-icon"><MapPin size={17}/></span><span>{copy.contact.address}</span></a>
      </section>
    </Reveal>
    <Reveal className="wrap footer-bottom">
      <span>{language === 'ar' ? `${copy.footer.copyright} © ${year}` : `© ${year} ${copy.footer.copyright}`}</span>
      <span className="footer-credit">{language === 'ar' ? 'صُمم بواسطة:' : 'Designed by:'} <a href="https://linktr.ee/mostafanasserelnaggar" target="_blank" rel="noopener noreferrer">Mostafa EL-Naggar</a></span>
    </Reveal>
  </footer>
}
export function PageHero({ eyebrow, title, text, image, compact = false }: { eyebrow: string; title: string; text: string; image: string; compact?: boolean }) {
 const reduce = useReducedMotion()
 const { copy } = useLanguage()
 return <section className={`page-hero ${compact?'compact':''}`} style={{backgroundImage:`linear-gradient(270deg,rgba(11,31,56,.9),rgba(11,31,56,.42)),url(${image})`}}><motion.div className="wrap page-hero-content" initial={reduce?false:{opacity:0,y:MOTION.distance.reveal}} animate={{opacity:1,y:0}} transition={transition(reduce, MOTION.duration.hero)}><span className="eyebrow light-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p><div className="breadcrumb"><Link to="/">{copy.nav[0]}</Link><ChevronRight size={14}/><span>{eyebrow}</span></div></motion.div></section>
}
export function CTA({copy}:{copy?:{ctaEyebrow:string;ctaTitle:string;ctaText:string;ctaButton:string}}) { const {copy:siteCopy}=useLanguage(); const c=copy??siteCopy.home; return <section className="cta"><Reveal className="wrap"><div className="cta-inner"><div><span className="eyebrow light-eyebrow">{c.ctaEyebrow}</span><h2>{c.ctaTitle}</h2><p>{c.ctaText}</p></div><Button to="/contact" variant="light">{c.ctaButton}</Button></div></Reveal></section> }
export function ScrollCue({label}:{label?:string}) { const {copy}=useLanguage(); return <Link to="/#intro" className="scroll-cue"><span>{label??copy.home.scroll}</span><ArrowDown size={15}/></Link> }
