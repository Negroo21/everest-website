import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { Reveal, PageHero, CTA, SectionHeading } from '../components/common'
import { ServiceCards } from '../components/sections'
import { imageUrl, imageSrcSet } from '../data/services'
import { arabicContent as data } from '../data/arabicContent'
import { useLanguage } from '../i18n/LanguageContext'
import { Check } from 'lucide-react'

export default function Services(){
  const {copy,language}=useLanguage(),c=copy.services,digits=language==='ar'?['١','٢','٣','٤']:['1','2','3','4']
  const location=useLocation(),reduce=useReducedMotion()
  useEffect(()=>{
    if(!location.hash)return
    const id=decodeURIComponent(location.hash.slice(1))
    let frame=0,attempts=0
    const scrollToService=()=>{
      const target=document.getElementById(id)
      if(target){target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});return}
      if(++attempts<30)frame=window.requestAnimationFrame(scrollToService)
    }
    frame=window.requestAnimationFrame(scrollToService)
    return()=>window.cancelAnimationFrame(frame)
  },[location.hash,language,reduce])
  return <>
    <PageHero eyebrow={c.heroEyebrow} title={c.heroTitle} text={c.heroText} image={imageUrl(data.images.servicesHero,1800)}/>
    <section className="section services-intro"><div className="wrap"><SectionHeading eyebrow={c.introEyebrow} title={c.introTitle} text={c.introText} center/></div></section>
    <section className="section services-section services-detail"><div className="wrap"><ServiceCards/></div></section>
    <section className="process-section section"><div className="wrap"><SectionHeading eyebrow={c.processEyebrow} title={c.processTitle} text={c.processText}/><div className="process-grid">{c.steps.map((step,i)=><Reveal key={step.title}><article className="process-step"><h3><span className="process-index">{digits[i]}</span><span className="process-dash" aria-hidden="true"/><span className="process-title">{step.title}</span></h3><p>{step.text}</p></article></Reveal>)}</div></div></section>
    <section className="section service-promise"><div className="wrap promise-grid"><Reveal><img src={imageUrl(data.images.servicePromise)} srcSet={imageSrcSet(data.images.servicePromise)} sizes="(max-width: 760px) calc(100vw - 40px), 50vw" alt={c.promiseAlt} loading="lazy" decoding="async"/></Reveal><Reveal><span className="eyebrow">{c.promiseEyebrow}</span><h2>{c.promiseTitle}</h2><p>{c.promiseText}</p>{c.promiseFeatures.map(feature=><p className="check-line" key={feature}><Check size={16}/>{feature}</p>)}</Reveal></div></section>
    <CTA copy={copy.home}/>
  </>
}
