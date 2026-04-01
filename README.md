# SkyZep — Luxury Concierge Website

A premium, ultra-modern website for SkyZep, a luxury concierge service specializing in private jet charters, yacht rentals, and exclusive villa bookings for ultra-high-net-worth individuals.

**Live Demo:** [https://skyzep.vercel.app](https://skyzep.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-14.2-000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)

---

## Features

### Public Pages
- **Home** — Hero section with cinematic imagery, trust bar, services preview, about snippet, testimonials carousel, destinations showcase, and CTA
- **Services** — Detailed breakdown of private jets, luxury yachts, and premium villas with process steps and additional services
- **About** — Company story, core values with icons, animated statistics counter, and mission statement
- **Contact** — Validated contact form (React Hook Form + Zod), company info, and social links

### Admin CMS
- **Dashboard** — Manage all content collections from a single interface
- **Page Editor** — Edit page-specific content (hero, story, etc.)
- **Content Editor** — Manage structured content (services, testimonials, destinations, values, stats)
- **Image Manager** — Upload, preview, and delete images
- **Rich List Editor** — Edit list items like additional services and process steps
- **Authentication** — Password-protected with HMAC session tokens and CSRF protection

### Technical
- Fully responsive design (mobile-first)
- Scroll-reveal animations via Framer Motion
- SEO-optimized with dynamic metadata
- Security headers (CSP, HSTS, X-Frame-Options, etc.)
- WhatsApp quick-chat integration
- File-based CMS using JSON — no database required

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 |
| Animations | Framer Motion 12 |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| CMS | Custom file-based (JSON in `/data`) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/<your-username>/skyzep.git
cd skyzep
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
CMS_PASSWORD=your_password_here
CMS_SESSION_SECRET=your_random_hex_string_here
```

Generate a session secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
 app/
   about/              # About page
   admin/              # CMS admin panel
     (dashboard)/      # Dashboard layout & pages
     login/            # Admin login
   api/
     cms/              # CMS API routes (auth, content, images, upload)
     contact/          # Contact form submission handler
   contact/            # Contact page
   services/           # Services page
   layout.tsx          # Root layout (fonts, navbar, footer)
   page.tsx            # Home page
   globals.css         # Global styles & Tailwind layers
 components/
   admin/              # CMS components (Sidebar, Editors, Uploader)
   about/              # About page sections
   contact/            # Contact form & info
   home/               # Home page sections
   layout/             # Navbar, Footer, WhatsApp button
   services/           # Services page sections
   ui/                 # Reusable UI (Button, Card, ScrollReveal, etc.)
 lib/
   cms.ts              # CMS read/write logic
   cms-data.ts         # Data fetching helpers
   cms-auth.ts         # Authentication & session management
   csrf.ts             # CSRF token generation/validation
   constants.ts        # Site config, services, testimonials, etc.
   utils.ts            # Utility functions (cn)
 types/                # TypeScript type definitions
data/                  # JSON content files (CMS data)
public/
   images/             # Static images (hero, services, destinations, about)
```

---

## CMS Access

Navigate to `/admin/login` and enter the password defined in `CMS_PASSWORD`.

The CMS allows editing:
- Site settings & metadata
- Navigation links
- Footer content
- Services, testimonials, destinations
- Stats, values, process steps
- Additional services
- Individual page content
- Image uploads

---

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Set environment variables in the Vercel dashboard:
- `CMS_PASSWORD`
- `CMS_SESSION_SECRET`

### Other Platforms

This is a standard Next.js app and can be deployed on any platform supporting Node.js:
- AWS Amplify
- Netlify
- Railway
- DigitalOcean App Platform
- Self-hosted with `npm run build && npm start`

---

## License

This project is proprietary. All rights reserved.
