import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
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
function RouteLoading() {
  return <div className="route-loading" aria-hidden="true" />
}

const MarkRouteReadyContext = React.createContext<((pathname: string) => void) | null>(null)

function RouteReady({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  const markRouteReady = React.useContext(MarkRouteReadyContext)
  React.useLayoutEffect(() => markRouteReady?.(pathname), [markRouteReady, pathname])
  return <>{children}</>
}

class RouteErrorBoundary extends React.Component<{
  children: React.ReactNode
  language: 'ar' | 'en'
  onError: () => void
}, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="route-error" role="alert">
        <p>{this.props.language === 'ar' ? 'تعذّر تحميل الصفحة.' : 'This page could not be loaded.'}</p>
        <button className="button button-dark" type="button" onClick={() => window.location.reload()}>
          {this.props.language === 'ar' ? 'إعادة المحاولة' : 'Try again'}
        </button>
      </div>
    )
  }
}

function Frame() {
  const loc = useLocation()
  const navigationType = useNavigationType()
  const reduce = useReducedMotion()
  const { language } = useLanguage()
  const [readyPathname, setReadyPathname] = React.useState(loc.pathname)
  const markRouteReady = React.useCallback((pathname: string) => setReadyPathname(pathname), [])

  React.useEffect(() => {
    document.title = pageTitles[loc.pathname]?.[language] ?? fallbackTitles[language]
    const description = pageDescriptions[loc.pathname]?.[language] ?? (language === 'ar'
      ? 'إيفرست للمقاولات والإنشاءات والتطوير العقاري. نحوّل رؤيتك إلى واقع من التخطيط حتى التسليم.'
      : 'Everest Construction provides contracting and construction services in Saudi Arabia.')
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
  }, [loc.pathname, language])

  const scrollPositions = React.useRef(new Map<string, { x: number; y: number }>())
  const activeLocationKey = React.useRef(loc.key)
  const activePathname = React.useRef(loc.pathname)
  React.useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const rememberPosition = () => scrollPositions.current.set(activeLocationKey.current, { x: window.scrollX, y: window.scrollY })
    window.addEventListener('scroll', rememberPosition, { passive: true })
    return () => {
      window.removeEventListener('scroll', rememberPosition)
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  React.useLayoutEffect(() => {
    const previousKey = activeLocationKey.current
    const previousPathname = activePathname.current
    const previousPosition = { x: window.scrollX, y: window.scrollY }
    const savedPosition = scrollPositions.current.get(loc.key)
    if (previousKey !== loc.key) scrollPositions.current.set(previousKey, previousPosition)
    activeLocationKey.current = loc.key
    activePathname.current = loc.pathname

    if (navigationType === 'POP') {
      const saved = savedPosition
      if (saved) {
        const restore = () => window.scrollTo({ left: saved.x, top: saved.y, behavior: 'instant' })
        if (previousPathname !== loc.pathname) {
          const isDestinationReady = () => {
            return Boolean(document.querySelector(`main[data-route="${CSS.escape(loc.pathname)}"][data-route-ready="true"]`))
          }
          if (isDestinationReady()) { restore(); return }
          let frame = 0
          const observer = new MutationObserver(() => {
            if (!isDestinationReady()) return
            observer.disconnect()
            frame = window.requestAnimationFrame(restore)
          })
          observer.observe(document.getElementById('root')!, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-route-ready'] })
          return () => { observer.disconnect(); window.cancelAnimationFrame(frame) }
        }
        restore()
        return
      }
      if (!loc.hash) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        return
      }
    }
    else if (!loc.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const id = decodeURIComponent(loc.hash.slice(1))
    let observer: MutationObserver | undefined
    let frame = 0
    let cancelled = false
    const findAndScroll = () => {
      if (cancelled) return false
      const route = document.querySelector(`main[data-route="${CSS.escape(loc.pathname)}"][data-route-ready="true"]`)
      const target = route?.querySelector(`#${CSS.escape(id)}`)
      if (!target) return false
      target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
      observer?.disconnect()
      return true
    }
    frame = window.requestAnimationFrame(() => {
      if (findAndScroll()) return
      observer = new MutationObserver(() => {
        if (findAndScroll()) observer?.disconnect()
        else {
          const route = document.querySelector(`main[data-route="${CSS.escape(loc.pathname)}"][data-route-ready="true"]`)
          if (route) observer?.disconnect()
        }
      })
      observer.observe(document.getElementById('root')!, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-route-ready'] })
    })
    return () => { cancelled = true; window.cancelAnimationFrame(frame); observer?.disconnect() }
  }, [loc.key, loc.pathname, loc.hash, navigationType, reduce])

  return <>
    <Navbar />
    <MarkRouteReadyContext.Provider value={markRouteReady}>
      <AnimatePresence mode="wait">
        <motion.main
          key={loc.pathname}
          data-route={loc.pathname}
          data-route-ready={readyPathname === loc.pathname ? 'true' : 'false'}
          initial={false}
          animate={{ y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -MOTION.distance.route }}
          transition={transition(reduce, MOTION.duration.standard)}
        >
          <RouteErrorBoundary key={loc.pathname} language={language} onError={() => markRouteReady(loc.pathname)}>
            <React.Suspense fallback={<RouteLoading />}>
              <Routes location={loc}>
                <Route path="/" element={<RouteReady pathname="/"><Home /></RouteReady>} />
                <Route path="/about" element={<RouteReady pathname="/about"><About /></RouteReady>} />
                <Route path="/services" element={<RouteReady pathname="/services"><Services /></RouteReady>} />
                <Route path="/contact" element={<RouteReady pathname="/contact"><Contact /></RouteReady>} />
                <Route path="*" element={<RouteReady pathname={loc.pathname}><NotFound /></RouteReady>} />
              </Routes>
            </React.Suspense>
          </RouteErrorBoundary>
        </motion.main>
      </AnimatePresence>
      <AnimatePresence>
        {readyPathname !== loc.pathname && <NavigationLoader key="navigation-loader" language={language} reduceMotion={reduce} />}
      </AnimatePresence>
    </MarkRouteReadyContext.Provider>
    <Footer />
    <BackToTop />
  </>
}

function NavigationLoader({ language, reduceMotion }: { language: 'ar' | 'en'; reduceMotion: boolean | null }) {
  return (
    <motion.div
      className="navigation-loader"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : .22, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navigation-loader-content">
        <div className="navigation-loader-brand">
          <span className="navigation-loader-wordmark">EVEREST</span>
          <span className="navigation-loader-wordmark-sub">CONSTRUCTION</span>
        </div>
        <span className="navigation-loader-spinner" aria-hidden="true" />
        <p className="navigation-loader-message">{language === 'ar' ? 'جارٍ تجهيز تجربتك...' : 'Preparing your experience…'}</p>
        <p className="navigation-loader-subtitle">{language === 'ar' ? 'هندسة • جودة • ثقة' : 'ENGINEERING • QUALITY • TRUST'}</p>
        <span className="navigation-loader-progress" aria-hidden="true"><span /></span>
      </div>
    </motion.div>
  )
}
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter
// Reuse the React root when Vite re-evaluates this entry module during development.
const appWindow = window as Window & { __everestReactRoot?: ReturnType<typeof ReactDOM.createRoot> }
const root = appWindow.__everestReactRoot ??= ReactDOM.createRoot(document.getElementById('root')!)
root.render(<React.StrictMode><Router><LanguageProvider><Frame/></LanguageProvider></Router></React.StrictMode>)
