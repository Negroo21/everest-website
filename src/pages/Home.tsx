import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { arabicContent as data } from '../data/arabicContent'
import { siteArabic as ar } from '../data/siteArabic'
import { Reveal, SectionHeading, Button, CTA } from '../components/common'
import { ServiceCards } from '../components/sections'
import { imageUrl, imageSrcSet } from '../data/services'

export default function Home(){
  const reduce=useReducedMotion(),c=ar.home
  return <>
    <section className="home-hero home-hero-ar" style={{backgroundImage:`linear-gradient(90deg,rgba(10,24,42,.72) 0%,rgba(10,24,42,.62) 48%,rgba(10,24,42,.78) 100%),url(${imageUrl(data.images.hero,2000)})`}}>
      <div className="wrap hero-inner"><motion.div initial={reduce?false:{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.85}}>
        <span className="eyebrow light-eyebrow">{c.eyebrow}</span><h1><span>{c.title}</span><em>{c.accent}</em></h1>
        <p>{c.description}</p><div className="hero-actions"><Button to="/services" variant="light">{c.services}</Button><Link className="hero-secondary" to="/contact">{c.contact}<ArrowRight size={16}/></Link></div>
      </motion.div></div>
    </section>
    <section className="section intro-section" id="intro"><div className="wrap intro-grid">
      <Reveal><div className="intro-photo"><img src={imageUrl(data.images.intro,1100)} srcSet={imageSrcSet(data.images.intro)} sizes="(max-width: 760px) calc(100vw - 40px), 50vw" alt={c.introAlt} loading="lazy" decoding="async"/></div></Reveal>
      <Reveal><div className="intro-copy"><SectionHeading eyebrow={c.introEyebrow} title={c.introTitle} text={c.introText}/><Link className="text-link" to="/about">{c.aboutLink}<ArrowRight size={15}/></Link></div></Reveal>
    </div></section>
    <section className="section services-section home-services"><div className="wrap"><SectionHeading eyebrow={c.servicesEyebrow} title={c.servicesTitle} text={c.servicesText}/><ServiceCards compact/><div className="home-services-action"><Button to="/services">{c.allServices}</Button></div></div></section>
    <CTA copy={c}/>
  </>
}
