# Meet Savani — Portfolio

Personal portfolio website of **Meet Savani**, Brand & UI/UX Designer
and React / Next.js front-end developer.

**Live site:** https://meet-savani.netlify.app/

Design with intention. Build with purpose.

## About

I design brand identities and digital products, then build them for the
web. This site showcases selected work, services, client reviews and
writing, and lets clients book a free discovery call.

Featured work includes **CoffeA** (brand identity) and
**Ace Automation** (website / AI automation).

## Pages

- **Home** — introduction, featured work carousel, services overview,
  client reviews
- **About** — background, skills and tools
- **Services** — brand identity, UI/UX design, pitch decks and
  front-end development
- **Portfolio** — project gallery with case studies
- **Blog** — articles on branding, UI/UX and design process
- **Client Reviews** — 4.7-star average rating from 12 clients
- **Contact** — contact form and free discovery-call booking

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS 4, styled-components |
| Routing | React Router 7 |
| Animation | Framer Motion |
| Icons | Lucide React |
| SEO | React Helmet Async, JSON-LD schema, sitemap, llms.txt |
| Booking | Cal.com embed |
| Hosting | Netlify |

## Project Structure

```
portfolio/
├── public/            Static files: icon, robots.txt, sitemap.xml,
│                      site.webmanifest, llms.txt
├── src/
│   ├── assets/        Images and media
│   ├── components/    Reusable UI components (Navbar, HeroCarousel, …)
│   ├── constants/     Site data: services, portfolio, blog, reviews, SEO
│   ├── hooks/         Custom React hooks
│   ├── pages/         Home, About, Services, Portfolio, Blog,
│   │                  ClientReviews, Contact, Privacy, Terms
│   ├── seo/           SEO head and content components
│   ├── utils/         Helpers and schema
│   ├── App.tsx        App entry and routes
│   ├── main.tsx       React entry point
│   └── index.css      Global styles
├── index.html         HTML entry with meta and structured data
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
git clone https://github.com/meetsavani07/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open the local URL Vite prints in your browser (usually
http://localhost:5173).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Design

- Monochrome dark theme: near-black `#0A0A0A` / `#0F0F0F` backgrounds,
  light `#E1E1E1` text
- Rounded dark-glass buttons with inner white shadow
- Responsive layout for desktop, tablet and mobile
- Homepage hero with a 3D coverflow carousel of featured work

## Connect

- **Website:** https://meet-savani.netlify.app/
- **LinkedIn:** https://www.linkedin.com/in/meet-savani-design/
- **Behance:** https://www.behance.net/meetsavani07
- **Book a free discovery call:**
  https://cal.com/meet-savani/free-discovery-call
- **WhatsApp:** https://wa.me/919824357565

## License

This project is for personal portfolio use. The design, content and
images belong to Meet Savani and may not be reused without permission.
