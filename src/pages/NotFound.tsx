import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
export default function NotFound(){const {copy}=useLanguage(),c=copy.notFound;return <section className="not-found" aria-labelledby="not-found-title"><span className="eyebrow">{c.eyebrow}</span><h1 id="not-found-title">{c.title}</h1><p>{c.text}</p><Link to="/" className="button button-dark">{c.button} <span aria-hidden="true">←</span></Link></section>}
