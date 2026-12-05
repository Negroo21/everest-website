import { Link } from 'react-router-dom'
import { siteArabic as ar } from '../data/siteArabic'
export default function NotFound(){const c=ar.notFound;return <main className="not-found"><span className="eyebrow">{c.eyebrow}</span><h1>{c.title}</h1><p>{c.text}</p><Link to="/" className="button button-dark">{c.button} <span>←</span></Link></main>}
