import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { arabicContent as data } from '../data/arabicContent'
import { useLanguage } from '../i18n/LanguageContext'
import { siteConfig } from '../config/siteConfig'
import { Reveal, SectionHeading, Button, CTA } from '../components/common'
import { ServiceCards } from '../components/sections'
import { imageUrl, imageSrcSet } from '../data/services'
import { MOTION, transition } from '../motion'

export default function Home(){
  const reduce=useReducedMotion(),{copy,language}=useLanguage(),c=copy.home
  const [accentLead,...accentRest]=c.accent.split(' ')
  const whatsappNumber=siteConfig.whatsapp.replace(/\D/g,'')
  const whatsappMessage=language==='ar'?'مرحباً، أرغب في طلب عرض سعر لخدماتكم الإنشائية والهندسية.':'Hello, I would like to request a quote for your construction and engineering services.'
  return <>
    <section className={`home-hero home-hero-${language}`} style={{backgroundImage:`linear-gradient(90deg,rgba(10,24,42,.72) 0%,rgba(10,24,42,.62) 48%,rgba(10,24,42,.78) 100%),url(${imageUrl(data.images.hero,2000)})`}}>
      <div className="wrap hero-inner"><motion.div initial={reduce?false:{opacity:1,y:MOTION.distance.reveal}} animate={{opacity:1,y:0}} transition={transition(reduce, MOTION.duration.hero)}>
        <span className="eyebrow light-eyebrow">{c.eyebrow}</span><h1>{language==='en'?<><span>{c.title}</span><span className="hero-accent-pair"><span>{accentLead}</span><em>{accentRest.join(' ')}</em></span></>:<><span>{c.title}</span><em>{c.accent}</em></>}</h1>
        <p>{c.description}</p><div className="hero-actions"><Button to="/services" variant="light">{c.services}</Button><a className="hero-whatsapp" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" aria-label={language==='ar'?'اطلب عرض سعر عبر واتساب':'Request a quote on WhatsApp'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.88 11.88 0 0 0 12.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.15 1.6 5.96L.02 24l6.26-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.47-8.42ZM12.06 21.8h-.01a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg><span>{language==='ar'?'اطلب عرض سعر الآن':'Request a quote'}</span></a></div>
      </motion.div></div>
    </section>
    <section className="section intro-section" id="intro"><div className="wrap intro-grid">
      <Reveal><div className="intro-photo"><img src={imageUrl(data.images.intro,1100)} srcSet={imageSrcSet(data.images.intro)} sizes="(max-width: 760px) calc(100vw - 40px), 50vw" alt={c.introAlt} loading="lazy" decoding="async"/></div></Reveal>
      <Reveal><div className="intro-copy"><SectionHeading eyebrow={c.introEyebrow} title={c.introTitle} text={c.introText}/><Link className="text-link" to="/about">{c.aboutLink}<ArrowRight size={15}/></Link></div></Reveal>
    </div></section>
    <ProjectVideoShowcase language={language} reduceMotion={reduce}/>
    <section className="section services-section home-services"><div className="wrap"><SectionHeading eyebrow={c.servicesEyebrow} title={c.servicesTitle} text={c.servicesText}/><ServiceCards compact/><div className="home-services-action"><Button to="/services">{c.allServices}</Button></div></div></section>
    <CTA copy={c}/>
  </>
}

function ProjectVideoShowcase({ language, reduceMotion }: { language: 'ar' | 'en'; reduceMotion: boolean | null }) {
  const playerRef = useRef<HTMLIFrameElement>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const isArabic = language === 'ar'

  useEffect(() => {
    const player = playerRef.current
    if (!hasStarted || !player || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || !entry.isIntersecting || entry.intersectionRatio < .27) {
        player.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), 'https://www.youtube-nocookie.com')
      }
    }, { threshold: [0, .27] })

    observer.observe(player)
    return () => observer.disconnect()
  }, [hasStarted])

  return <section className="section video-showcase" aria-labelledby="project-video-title">
    <div className="wrap">
      <motion.div
        className="video-showcase-heading"
        initial={reduceMotion ? false : { y: MOTION.distance.reveal }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: .25 }}
        transition={transition(reduceMotion, MOTION.duration.reveal)}
      >
        <div className="video-showcase-copy">
          <span className="video-showcase-label" dir={isArabic ? 'rtl' : 'ltr'} lang={isArabic ? 'ar' : 'en'}><span aria-hidden="true"/>{isArabic ? 'من قلب مواقع التنفيذ' : 'OUR PROJECTS IN ACTION'}</span>
          <h2 id="project-video-title" lang={isArabic ? 'ar' : 'en'}>
            {isArabic ? 'بعض النماذج من أعمالنا التنفيذية' : 'Selected Work from Our Projects'}
          </h2>
          <h3>{isArabic ? 'في مختلف المواقع' : 'Across Different Sites'}</h3>
          <p>{isArabic
            ? 'نستعرض لكم جانبًا من أعمالنا التنفيذية ومراحل الإنجاز في مختلف المواقع، حيث تلتقي الخبرة الهندسية بجودة التنفيذ والالتزام بأعلى معايير العمل.'
            : 'A look at our work on site and the progress behind each project, where engineering experience meets quality execution and a commitment to high standards.'}</p>
        </div>
        <span className="video-showcase-rule" aria-hidden="true"/>
      </motion.div>

      <motion.div
        className="video-showcase-frame"
        initial={reduceMotion ? false : { y: MOTION.distance.reveal }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: .15 }}
        transition={transition(reduceMotion, MOTION.duration.reveal, 0.06)}
      >
        <div className="video-showcase-viewport">
          {hasStarted ? <iframe
            ref={playerRef}
            className="project-showcase-video"
            src={`https://www.youtube-nocookie.com/embed/Fa90ENZ3lSw?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0&origin=${encodeURIComponent(window.location.origin)}`}
            title={isArabic ? 'فيديو من أعمال إيفرست التنفيذية' : 'Video of Everest construction work'}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          /> : <div className="project-showcase-poster-overlay">
            <img
              className="project-showcase-poster"
              src={`${import.meta.env.BASE_URL}images/structural-works.webp`}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <button
              className="project-showcase-play"
              type="button"
              onClick={() => setHasStarted(true)}
              aria-label={isArabic ? 'تشغيل فيديو أعمالنا التنفيذية' : 'Play our project video'}
            ><Play size={25} fill="currentColor" aria-hidden="true"/></button>
          </div>}
        </div>
      </motion.div>
    </div>
  </section>
}
