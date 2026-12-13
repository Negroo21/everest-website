import { Reveal, PageHero, CTA, SectionHeading } from '../components/common'
import { ServiceCards, ServicesSectionHeading } from '../components/sections'
import { imageUrl, imageSrcSet } from '../data/services'
import { arabicContent as data } from '../data/arabicContent'
import { useLanguage } from '../i18n/LanguageContext'
import { Check } from 'lucide-react'

export default function Services(){
  const {copy,language}=useLanguage(),c=copy.services,digits=language==='ar'?['١','٢','٣','٤']:['1','2','3','4']
  return <>
    <PageHero eyebrow={c.heroEyebrow} title={c.heroTitle} text={c.heroText} image={imageUrl(data.images.servicesHero,1800)}/>
    <section className="section services-intro"><div className="wrap"><ServicesSectionHeading eyebrow={c.introEyebrow} title={c.introTitle} text={c.introText} center/></div></section>
    <section className="section services-section services-detail"><div className="wrap"><ServiceCards/></div></section>
    <section className="process-section section"><div className="wrap"><SectionHeading eyebrow={c.processEyebrow} title={c.processTitle} text={c.processText}/><div className="process-grid">{c.steps.map((step,i)=><Reveal key={step.title}><article className="process-step"><h3><span className="process-index">{digits[i]}</span><span className="process-dash" aria-hidden="true"/><span className="process-title">{step.title}</span></h3><p>{step.text}</p></article></Reveal>)}</div></div></section>
    <section className="section service-promise"><div className="wrap promise-grid"><Reveal><img src={imageUrl(data.images.servicePromise)} srcSet={imageSrcSet(data.images.servicePromise)} sizes="(max-width: 760px) calc(100vw - 40px), 50vw" alt={c.promiseAlt} loading="lazy" decoding="async"/></Reveal><Reveal><span className="eyebrow">{c.promiseEyebrow}</span><h2>{c.promiseTitle}</h2><p>{c.promiseText}</p>{c.promiseFeatures.map(feature=><p className="check-line" key={feature}><Check size={16}/>{feature}</p>)}</Reveal></div></section>
    <CTA copy={copy.home}/>
  </>
}

