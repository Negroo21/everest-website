import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Navbar, Footer, BackToTop } from './components/common'
import Home from './pages/Home'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import './styles.css'
import { MOTION, transition } from './motion'

const About = React.lazy(() => import('./pages/About'))
const Services = React.lazy(() => import('./pages/Services'))
const Contact = React.lazy(() => import('./pages/Contact'))
const NotFound = React.lazy(() => import('./pages/NotFound'))

const pageTitles:Record<string,{ar:string;en:string}>={
  '/':{ar:'الرئيسية',en:'Home'},
  '/about':{ar:'من نحن',en:'About Us'},
  '/services':{ar:'خدماتنا',en:'Our Services'},
  '/contact':{ar:'اتصل بنا',en:'Contact Us'},
}
const fallbackTitles={ar:'الصفحة غير موجودة',en:'Page Not Found'}
const pageDescriptions:Record<string,{ar:string;en:string}>={
  '/':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Explore Everest Construction’s contracting, construction and real estate development services in Saudi Arabia, from planning and design through handover.'},
  '/about':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Learn about Everest Construction, a Saudi contracting company focused on careful planning, coordinated delivery and quality construction.'},
  '/services':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Explore Everest Construction services, including general contracting, infrastructure, structural works, renovation, turnkey delivery and interiors.'},
  '/contact':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Contact Everest Construction in Al Qassim, Saudi Arabia, to discuss your construction or real estate development project.'},
}
function Frame(){const loc=useLocation(),reduce=useReducedMotion(),{language}=useLanguage();React.useEffect(()=>{document.title=pageTitles[loc.pathname]?.[language]??fallbackTitles[language];const description=pageDescriptions[loc.pathname]?.[language]??(language==='ar'?'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.':'Everest Construction provides contracting and construction services in Saudi Arabia.');document.querySelector('meta[name="description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',description)},[loc.pathname,language]);React.useEffect(()=>{if(!loc.hash)window.scrollTo(0,0)},[loc.pathname,loc.hash]);return <><Navbar/><AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={false} animate={{y:0}} exit={reduce?undefined:{opacity:0,y:-MOTION.distance.route}} transition={transition(reduce,MOTION.duration.standard)}><React.Suspense fallback={null}><Routes location={loc}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></React.Suspense></motion.main></AnimatePresence><Footer/><BackToTop/></>}
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Router><LanguageProvider><Frame/></LanguageProvider></Router></React.StrictMode>)
