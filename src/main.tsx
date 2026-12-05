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
import './styles.css'

const pageTitles:Record<string,string>={
  '/':'من الفكرة إلى التنفيذ | إيفرست للمقاولات',
  '/about':'من نحن | إيفرست للمقاولات',
  '/services':'خدماتنا | إيفرست للمقاولات',
  '/contact':'تواصل معنا | إيفرست للمقاولات',
}
function Frame(){const loc=useLocation(),reduce=useReducedMotion();React.useEffect(()=>{document.title=pageTitles[loc.pathname]??'الصفحة غير موجودة | إيفرست للمقاولات';const language=document.documentElement.lang||'ar';document.documentElement.dir=language.toLowerCase().startsWith('ar')?'rtl':'ltr';window.scrollTo(0,0)},[loc.pathname]);return <><Navbar/><AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={reduce?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:reduce?0:.28,ease:[.22,1,.36,1]}}><Routes location={loc}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence><Footer/><BackToTop/></>}
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Router><Frame/></Router></React.StrictMode>)
