import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Compass, DraftingCompass, ShieldCheck, TrendingUp } from 'lucide-react'
import { services, imageUrl, imageSrcSet } from '../data/services'
import { statistics } from '../data/statistics'
import { content } from '../data/content'
import { serviceTranslations } from '../data/serviceTranslations'
import { useLanguage } from '../i18n/LanguageContext'
import { Reveal, SectionHeading } from './common'
import { MOTION, transition } from '../motion'

export function ServiceCards({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  const { language } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <div className="service-grid">
      {services.slice(0, limit ?? services.length).map((service, index) => {
        const text = language === 'ar' ? service : serviceTranslations[index]
        const content = (
          <>
            <div className="service-image">
              <img
                src={imageUrl(service.image, 800)}
                srcSet={imageSrcSet(service.image)}
                sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) 50vw, 33vw"
                alt={text.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <span className="service-icon"><service.icon size={21} /></span>
            </div>
            <div className="service-copy">
              <h3>{text.title}</h3>
              {!compact && <>
                <p>{text.short}</p>
                <p>{text.description}</p>
                <ul className="service-features">
                  {text.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
              </>}
            </div>
          </>
        )

        return (
          <motion.div
            key={service.id}
            initial={reduce ? false : { opacity: 0, y: MOTION.distance.reveal }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .16 }}
            transition={transition(reduce, MOTION.duration.reveal, index * MOTION.stagger.cards)}
          >
            {compact ? (
              <Link to={`/services#${service.id}`} className="service-card service-card-link">
                {content}
              </Link>
            ) : (
              <article id={service.id} className="service-card service-card-static">
                {content}
              </article>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

export function ServicesSectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  const reduce = useReducedMotion()
  return <motion.div
    initial={reduce ? false : { opacity: 0, y: MOTION.distance.reveal }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .35 }}
    transition={transition(reduce, MOTION.duration.reveal)}
  >
    <SectionHeading eyebrow={eyebrow} title={title} text={text} center={center}/>
  </motion.div>
}
export function Stats() { const reduce=useReducedMotion(),{language}=useLanguage();const labels=language==='ar'?['مشروعات ومجالات متنوعة','عاماً من الخبرة','متخصصاً في فريق العمل','مؤشر رضا العملاء']:['Projects and sectors served','Years of experience','Skilled team members','Client satisfaction']; return <div className="stats-grid">{statistics.map((s,i)=><Reveal key={labels[i]}><div className="stat"><strong><Counter target={s.value} reduced={reduce}/>{s.suffix}</strong><span>{labels[i]}</span></div></Reveal>)}</div> }
function Counter({target,reduced}:{target:number;reduced:boolean|null}){
  const node=useRef<HTMLSpanElement>(null),[value,setValue]=useState(target)
  useEffect(()=>{
    const element=node.current
    if(!element||reduced||!('IntersectionObserver' in window))return
    let frame=0
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry?.isIntersecting)return
      observer.disconnect()
      const start=performance.now(),duration=900
      let lastUpdate=start
      setValue(0)
      const tick=(now:number)=>{const progress=Math.min(1,(now-start)/duration);if(now-lastUpdate>=34||progress===1){setValue(Math.round(target*(1-Math.pow(1-progress,3))));lastUpdate=now}if(progress<1)frame=requestAnimationFrame(tick)}
      frame=requestAnimationFrame(tick)
    },{threshold:.3})
    observer.observe(element)
    return()=>{observer.disconnect();cancelAnimationFrame(frame)}
  },[target,reduced])
  return <span ref={node} aria-label={String(target)}>{value}</span>
}
const advantageIcons=[Compass,ShieldCheck,DraftingCompass,TrendingUp]
export function Advantages({items}:{items?:{title:string;text:string}[]}){const {copy}=useLanguage();const list=items??copy.about.advantages;return <div className="advantage-grid">{list.map((a,i)=>{const Icon=advantageIcons[i];return <Reveal key={a.title} delay={i*.07}><div className="advantage"><span className="advantage-icon"><Icon size={23}/></span><h3>{a.title}</h3><p>{a.text}</p></div></Reveal>})}</div>}
export function IntroSection(){const {copy}=useLanguage(),c=copy.home;return <section className="section intro-section" id="intro"><div className="wrap intro-grid"><Reveal><div className="intro-photo"><img src={imageUrl(content.images.intro,1100)} srcSet={imageSrcSet(content.images.intro)} sizes="(max-width: 760px) calc(100vw - 40px), 50vw" alt={c.introAlt} loading="lazy" decoding="async"/></div></Reveal><Reveal><div className="intro-copy"><SectionHeading eyebrow={c.introEyebrow} title={c.introTitle} text={c.introText}/><Link className="text-link" to="/about">{c.aboutLink} <ArrowRight size={15}/></Link></div></Reveal></div></section>}
export function ServicesSection({all=false}:{all?:boolean}){const {copy}=useLanguage(),c=copy.home,s=copy.services;return <section className="section services-section"><div className="wrap"><div className="section-top"><SectionHeading eyebrow={all?s.introEyebrow:c.servicesEyebrow} title={all?s.introTitle:c.servicesTitle} text={all?s.introText:c.servicesText}/>{!all&&<Link to="/services" className="text-link desktop-more">{c.allServices} <ArrowRight size={15}/></Link>}</div><ServiceCards limit={all?undefined:3} compact={!all}/></div></section>}
export { SectionHeading }

