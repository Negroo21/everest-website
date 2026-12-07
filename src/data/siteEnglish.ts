import { content } from './content'
import { siteArabic } from './siteArabic'

// English presentation of the existing Arabic site copy. Values are adapted from
// the project's existing English content dictionary and its verified Arabic copy.
export const siteEnglish = {
  nav: ['Home', 'About', 'Services', 'Contact'],
  brand: 'Everest Construction',
  home: {
    eyebrow: 'EVEREST CONSTRUCTION', title: 'From Vision', accent: 'to Execution',
    description: 'We deliver contracting, construction and real estate development services from planning and design through handover, with a steady focus on quality, precision and clear communication.',
    services: content.home.heroButton, contact: content.home.heroContact, scroll: content.common.scroll,
    introEyebrow: content.home.introEyebrow, introTitle: content.home.introTitle, introText: content.home.introText,
    introAlt: content.home.introAlt, aboutLink: content.home.introLink,
    servicesEyebrow: content.home.servicesEyebrow, servicesTitle: content.home.servicesTitle, servicesText: content.home.servicesText,
    allServices: content.home.servicesLink,
    projectsEyebrow: content.home.projectsEyebrow, projectsTitle: content.home.projectsTitle, projectsText: content.home.projectsText,
    projectsLink: content.home.projectsLink, projectsNote: content.home.projectsNote,
    ctaEyebrow: content.common.ctaEyebrow, ctaTitle: content.common.ctaTitle, ctaText: content.common.ctaText, ctaButton: content.common.ctaButton,
  },
  about: {
    heroEyebrow: content.about.heroEyebrow, heroTitle: content.about.heroTitle, heroText: content.about.heroText,
    introEyebrow: content.about.introEyebrow, introTitle: content.about.introTitle, introText: content.about.introText, introBody: content.about.introBody,
    imageAlt: content.about.imageAlt, storyAlt: content.about.storyAlt,
    storyEyebrow: content.about.storyEyebrow, storyTitle: content.about.storyTitle, storyText: content.about.storyText,
    storySecond: content.about.storySecond, storyCaption: content.about.storyCaption,
    valuesEyebrow: content.about.valuesEyebrow, valuesTitle: content.about.valuesTitle, valuesText: content.about.valuesText,
    values: content.about.values,
    whyEyebrow: content.about.whyEyebrow, whyTitle: content.about.whyTitle,
    advantages: content.home.advantages,
    statsEyebrow: content.home.statsEyebrow, statsTitle: content.about.statsTitle, statsNote: content.home.statsNote,
    ctaEyebrow: content.common.ctaEyebrow, ctaTitle: content.common.ctaTitle, ctaText: content.common.ctaText, ctaButton: content.common.ctaButton,
  },
  services: {
    heroEyebrow: content.services.heroEyebrow, heroTitle: content.services.heroTitle, heroText: content.services.heroText,
    introEyebrow: content.services.introEyebrow, introTitle: content.services.introTitle, introText: content.services.introText,
    processEyebrow: content.services.processEyebrow, processTitle: content.services.processTitle, processText: content.services.processText,
    steps: content.services.process,
    promiseEyebrow: content.services.promiseEyebrow, promiseTitle: content.services.promiseTitle, promiseText: content.services.promiseText,
    promiseFeatures: content.services.promiseFeatures, promiseAlt: content.services.promiseAlt,
  },
  projects: {
    eyebrow: 'OUR PROJECTS', title: 'Spaces and ideas that inspire us.',
    text: 'Explore illustrative concepts across the types of spaces and projects that inform our work. A portfolio of completed company projects will be added when verified details are available.',
    categories: ['Commercial', 'Residential', 'Interior design'],
    locations: ['Riyadh, Saudi Arabia', 'Jeddah, Saudi Arabia', 'Al Khobar, Saudi Arabia'],
    names: ['A New Perspective', 'Courtyard Residence', 'Lines of Light'],
    alt: 'Illustrative {category} architectural concept',
    note: 'These images and titles are illustrative concepts; they do not represent completed Everest projects.',
  },
  contact: {
    heroEyebrow: content.contact.heroEyebrow, heroTitle: content.contact.heroTitle, heroText: content.contact.heroText,
    eyebrow: content.contact.eyebrow, title: content.contact.title, intro: 'Call, message or email us using the details below. We’ll be glad to hear from you.',
    call: content.contact.call, whatsapp: content.contact.whatsapp, email: content.contact.email, office: content.contact.office, hours: content.contact.hours,
    address: 'Al Qassim – Unaizah – Al Shubaili Road', workHours: 'Saturday to Thursday, 9:00 am–9:00 pm',
    formTitle: content.contact.formTitle, formIntro: content.contact.formIntro, mapTitle: content.contact.mapTitle, mapButton: content.contact.mapButton,
    fields: content.contact.fields, validation: content.contact.validation, send: content.contact.send, loading: content.contact.loading,
    successTitle: content.contact.successTitle,
    successText: 'This form is a preview and does not send messages. Please contact us directly by phone or email.',
    again: content.contact.again, privacy: content.contact.privacy,
  },
  footer: {
    description: 'Everest Construction delivers contracting, construction and real estate development services in Saudi Arabia.',
    explore: 'Explore', services: 'Our Services', contact: 'Contact', copyright: 'Everest Construction. All rights reserved.', signoff: content.common.footerSignoff,
  },
  notFound: content.notFound,
} satisfies typeof siteArabic
