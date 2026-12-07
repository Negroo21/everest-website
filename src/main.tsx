import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Navbar, Footer, BackToTop } from './components/common'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import './styles.css'

const pageTitles:Record<string,{ar:string;en:string}>={
  '/':{ar:'من الفكرة إلى التنفيذ | إيفرست للمقاولات',en:'Everest Construction | Saudi Arabia'},
  '/about':{ar:'من نحن | إيفرست للمقاولات',en:'About Everest Construction | Saudi Arabia'},
  '/services':{ar:'خدماتنا | إيفرست للمقاولات',en:'Construction Services | Everest Construction'},
  '/contact':{ar:'تواصل معنا | إيفرست للمقاولات',en:'Contact Everest Construction | Saudi Arabia'},
}
const pageDescriptions:Record<string,{ar:string;en:string}>={
  '/':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Explore Everest Construction’s contracting, construction and real estate development services in Saudi Arabia, from planning and design through handover.'},
  '/about':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Learn about Everest Construction, a Saudi contracting company focused on careful planning, coordinated delivery and quality construction.'},
  '/services':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Explore Everest Construction services, including general contracting, infrastructure, structural works, renovation, turnkey delivery and interiors.'},
  '/contact':{ar:'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.',en:'Contact Everest Construction in Al Qassim, Saudi Arabia, to discuss your construction or real estate development project.'},
}
function Frame(){const loc=useLocation(),reduce=useReducedMotion(),{language}=useLanguage();React.useEffect(()=>{document.title=pageTitles[loc.pathname]?.[language]??(language==='ar'?'الصفحة غير موجودة | إيفرست للمقاولات':'Page not found | Everest Construction');const description=pageDescriptions[loc.pathname]?.[language]??(language==='ar'?'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.':'Everest Construction provides contracting and construction services in Saudi Arabia.');document.querySelector('meta[name="description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',description)},[loc.pathname,language]);React.useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);return <><Navbar/><AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={reduce?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:reduce?0:.28,ease:[.22,1,.36,1]}}><Routes location={loc}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence><Footer/><BackToTop/></>}
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Router><LanguageProvider><Frame/></LanguageProvider></Router></React.StrictMode>)
