import { Reveal, PageHero, CTA, SectionHeading } from '../components/common'
import { Advantages } from '../components/sections'
import { imageUrl, imageSrcSet } from '../data/services'
import { content } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'

export default function About(){const {copy}=useLanguage(),c=copy.about;return <>
  <PageHero eyebrow={c.heroEyebrow} title={c.heroTitle} text={c.heroText} image={imageUrl(content.images.aboutHero,1800)}/>
  <section className="section"><div className="wrap about-intro"><Reveal><SectionHeading eyebrow={c.introEyebrow} title={c.introTitle} text={c.introText}/><p>{c.introBody}</p></Reveal><Reveal><img className="about-image" src={imageUrl(content.images.about)} srcSet={imageSrcSet(content.images.about)} sizes="(max-width: 760px) calc(100vw - 40px), 45vw" alt={c.imageAlt} loading="lazy" decoding="async"/></Reveal></div></section>
  <section className="section story-section"><div className="wrap story-grid"><Reveal><div className="story-photo"><img src={imageUrl(content.images.story)} srcSet={imageSrcSet(content.images.story)} sizes="(max-width: 760px) calc(100vw - 40px), 45vw" alt={c.storyAlt} loading="lazy" decoding="async"/></div></Reveal><Reveal><span className="eyebrow">{c.storyEyebrow}</span><h2>{c.storyTitle}</h2><p>{c.storyText}</p><p>{c.storySecond}</p></Reveal></div></section>
  <section className="section values-section"><div className="wrap"><SectionHeading eyebrow={c.valuesEyebrow} title={c.valuesTitle} text={c.valuesText}/><div className="values-grid">{c.values.map(value=><Reveal key={value.label}><article><span>{value.label}</span><h3>{value.title}</h3><p>{value.text}</p></article></Reveal>)}</div></div></section>
  <section className="section"><div className="wrap"><div className="section-top"><SectionHeading eyebrow={c.whyEyebrow} title={c.whyTitle}/></div><Advantages items={c.advantages}/></div></section>
  <CTA copy={c}/>
</>}
