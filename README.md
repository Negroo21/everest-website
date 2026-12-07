# Everest Construction website

A responsive React, TypeScript and Vite website for Everest Construction. The four main pages are Home, About Us, Services and Contact Us, with a custom 404 route.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create an optimized production build with `npm run build`, or preview it with `npm run preview`.

## Deploy to GitHub Pages

The `main` branch deploys automatically through `.github/workflows/deploy.yml`. The Pages build uses the `/everest-website/` repository base path and hash-based routing so page refreshes work on GitHub Pages. Run `npm run build:pages` to produce the same static build locally.

## Update the content

- Most page headings, paragraphs, buttons, form labels and image selections: `src/data/content.ts`.
- Company name, colors, contacts, address, hours and social links: `src/config/siteConfig.ts`.
- Services and their features/images: `src/data/services.ts`.
- Project concepts and project images: `src/data/projects.ts`.
- Homepage and about page statistics: `src/data/statistics.ts`.
- Navigation labels and page routes: `src/data/navigation.ts`.
- Service card copy, photos and feature lists: `src/data/services.ts`.
- Project cards and photos: `src/data/projects.ts`.
- Page titles and descriptions: `src/main.tsx` and the base tags in `index.html`.

Statistics and portfolio entries are clearly marked as placeholders. Replace them with verified company information before publishing. The current project cards illustrate directions rather than completed Everest projects.

## Replace images and logo

Images selected for page heroes and illustrations are grouped in `content.images` in `src/data/content.ts`; service and project images are in their respective data files. These use Unsplash photo IDs as temporary placeholders. To use your own image, copy it into `public/images/` (create the folder if needed), then set its path to `/images/your-file.jpg` in the corresponding content/data entry. The site also accepts Unsplash photo IDs. Update the corresponding alt text in the same content/data file. Store company logo files under `src/assets/`, then set `logo` in `siteConfig.ts` and update the shared brand markup in `src/components/common.tsx` to display it. The current E monogram is a typographic placeholder.

## Contact page

The contact page provides direct phone, WhatsApp, email, office, and work-hours information, followed by the office map. It does not include a message form.

## Appearance themes

The site includes coordinated light and deep navy dark themes. Visitors can switch themes from the navigation bar; their choice is saved in local storage. On a first visit, the site follows the device color preference. Theme colors and component treatments are defined in `src/styles.css`, and the early theme initialization is in `index.html` to avoid showing the wrong theme during page load.

## Arabic and RTL readiness

Page content is kept separate from layout components, making translation straightforward. For an Arabic version, provide translated content, set the document `lang="ar"` and `dir="rtl"`, and add direction-aware layout rules. No nonfunctional language switcher is included.

## Deployment and a .sa domain

Build with `npm run build`, then deploy the generated `dist/` directory to a static hosting provider such as Vercel, Netlify or an equivalent service. Connect a domain registered through a .sa accredited registrar in the hosting provider's domain settings, then follow the provider's DNS instructions at the registrar. Confirm DNS and HTTPS are active before sharing the site.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router and Lucide React.
