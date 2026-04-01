# SkyZep — Luxury Concierge Website

A premium, ultra-modern website for SkyZep, a luxury concierge service specializing in private jet charters, yacht rentals, and exclusive villa bookings for ultra-high-net-worth individuals.

![Next.js](https://img.shields.io/badge/Next.js-14.2-000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)

---

## Features

### Public Pages

**Home (`/`)**
- Full-screen hero section with cinematic background image and animated text overlay
- Trust bar displaying key stats (500+ UHNW clients, 24/7 availability, 50+ destinations)
- Services preview with hover-reveal cards (Private Jets, Luxury Yachts, Premium Villas)
- About snippet with image and description
- Testimonials carousel with quote transitions
- Destinations showcase grid (Dubai, Monaco, Maldives, Santorini)
- CTA section with gradient glow effects
- WhatsApp quick-chat floating button

**Services (`/services`)**
- Hero section with page title and description
- Detailed service blocks with feature lists and images
- Step-by-step booking process section
- Additional services grid (Event Planning, Security, Personal Chef, Transportation, Wellness)

**About (`/about`)**
- Hero section with company introduction
- Our Story section with image
- Core values grid with icons (Discretion, Excellence, Global Reach, Personalization)
- Animated statistics counter (clients, destinations, availability, years)
- Mission statement section

**Contact (`/contact`)**
- Validated contact form using React Hook Form + Zod
- Fields: name, email, phone (optional), service interest dropdown, message
- Company contact information (email, phone, address)
- Social media links (Instagram, LinkedIn, Twitter)

**404 Page**
- Custom styled not-found page with navigation back to home

### Admin CMS (`/admin`)

- **Login** — Password-protected access with rate limiting (5 attempts per 15 minutes)
- **Dashboard** — Overview of all editable content collections
- **Page Editor** — Edit content for individual pages (home, about, services, contact)
- **Content Editor** — Manage singleton collections (site settings, footer, contact form config)
- **List Editor** — Manage list collections (services, testimonials, destinations, values, stats, navigation, process steps, additional services, trust bar)
- **Image Manager** — Upload, preview, and delete images with grid layout
- **Session Management** — HMAC-signed tokens with 24-hour expiry, CSRF protection on write operations

### Technical Features

- Fully responsive design (mobile-first, breakpoints at md/lg/xl)
- Scroll-reveal animations on all sections using Framer Motion `whileInView`
- Per-page SEO metadata (title, description)
- Security headers: CSP, HSTS, X-Frame-Options, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy
- File-based CMS using JSON files in `/data` — no database required
- Server Components for data fetching, Client Components for interactivity
- Optimized font loading with `next/font` (Playfair Display serif + DM Sans sans-serif)

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3.4 |
| Animations | Framer Motion 12 |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| CMS | Custom file-based (JSON in `/data`) |
| Fonts | Playfair Display, DM Sans (via `next/font`) |

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/skyzep.git
cd skyzep
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
CMS_PASSWORD=admin123
CMS_SESSION_SECRET=your_random_hex_string_here
```

Generate a secure session secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The dev server supports hot-reload — changes to code and content are reflected immediately.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

---

## Project Structure

```
skyzep/
├── data/                          # CMS JSON content files
│   ├── site-settings.json         # Site name, tagline, description, contact info
│   ├── nav.json                   # Navigation links
│   ├── footer.json                # Footer content and links
│   ├── services.json              # Main services (jets, yachts, villas)
│   ├── testimonials.json          # Client testimonials
│   ├── destinations.json          # Destination cards
│   ├── values.json                # Company core values
│   ├── stats.json                 # Statistics counters
│   ├── trust-bar.json             # Home page trust bar items
│   ├── process-steps.json         # Service booking process steps
│   ├── additional-services.json   # Additional service offerings
│   ├── contact-form.json          # Contact form configuration
│   ├── 404.json                   # 404 page content
│   └── pages/                     # Per-page content
│       ├── home.json
│       ├── about.json
│       ├── services.json
│       └── contact.json
├── public/
│   └── images/                    # Static images
│       ├── hero/                  # Hero background images
│       ├── services/              # Service card images
│       ├── destinations/          # Destination images
│       └── about/                 # About page images
├── src/
│   ├── app/                       # Next.js App Router pages
│   │   ├── layout.tsx             # Root layout (fonts, navbar, footer)
│   │   ├── page.tsx               # Home page
│   │   ├── globals.css            # Global styles and Tailwind config
│   │   ├── not-found.tsx          # 404 page
│   │   ├── about/page.tsx         # About page
│   │   ├── services/page.tsx      # Services page
│   │   ├── contact/page.tsx       # Contact page
│   │   ├── admin/                 # CMS admin panel
│   │   │   ├── layout.tsx         # Admin metadata
│   │   │   ├── login/page.tsx     # Login page
│   │   │   └── (dashboard)/       # Authenticated admin pages
│   │   │       ├── layout.tsx     # Auth check + sidebar
│   │   │       ├── page.tsx       # Dashboard home
│   │   │       ├── [collection]/page.tsx  # Collection editor
│   │   │       ├── pages/[page]/page.tsx  # Page content editor
│   │   │       └── images/page.tsx        # Image manager
│   │   └── api/                   # API routes
│   │       ├── cms/auth/          # Login/logout/session check
│   │       ├── cms/content/       # CRUD for collections
│   │       ├── cms/content/page/  # CRUD for page content
│   │       ├── cms/images/        # Image listing/deletion
│   │       ├── cms/upload/        # Image upload
│   │       └── contact/           # Contact form submission
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, WhatsAppButton
│   │   ├── home/                  # Home page sections
│   │   ├── about/                 # About page sections
│   │   ├── services/              # Services page sections
│   │   ├── contact/               # Contact form and info
│   │   ├── admin/                 # CMS editor components
│   │   └── ui/                    # Reusable UI components
│   ├── lib/
│   │   ├── cms.ts                 # File-based CMS read/write operations
│   │   ├── cms-data.ts            # Typed data fetching helpers
│   │   ├── cms-auth.ts            # Password verification, session tokens
│   │   ├── csrf.ts                # CSRF token generation/validation
│   │   ├── constants.ts           # Site config, static data fallbacks
│   │   └── utils.ts               # Utility functions (cn for classnames)
│   └── types/
│       └── index.ts               # TypeScript type definitions
├── tailwind.config.ts             # Tailwind with custom colors and fonts
├── next.config.mjs                # Security headers config
├── tsconfig.json                  # TypeScript configuration
└── package.json
```

---

## CMS Usage

### Access

Navigate to `/admin/login` and enter the password defined in `CMS_PASSWORD` in your `.env.local`.

### Editable Content

| Collection | Type | Description |
|------------|------|-------------|
| Site Settings | Singleton | Site name, tagline, description, email, phone, address |
| Navigation | List | Navbar links |
| Footer | Singleton | Footer description, links, social links |
| Services | List | Main service cards (title, description, features, image) |
| Testimonials | List | Client quotes with name and title |
| Destinations | List | Destination cards with name and image |
| Values | List | Core values with title, description, icon |
| Statistics | List | Counter stats (value, suffix, label) |
| Trust Bar | List | Home page trust bar items |
| Process Steps | List | Booking process steps |
| Additional Services | List | Extra service offerings |
| Contact Form | Singleton | Form heading and description |
| 404 Page | Singleton | Not-found page content |

### Page Content

Each page (home, about, services, contact) has its own content file in `data/pages/` with sections that can be edited individually.

### Image Management

Upload images via the Images tab in the admin dashboard. Images are stored in `public/images/uploads/` and can be referenced in content fields.

---

## Deployment

This is a standard Next.js 14 application. Deploy on any platform that supports Node.js:

- **Vercel** — `npm i -g vercel && vercel`
- **Netlify** — Connect repo, build command: `npm run build`, publish: `.next`
- **Railway** — Connect repo, auto-detects Next.js
- **Docker** — Use the official Node.js 18+ image
- **Self-hosted** — `npm run build && npm start` (runs on port 3000)

Set these environment variables on your hosting platform:

```
CMS_PASSWORD=your_password
CMS_SESSION_SECRET=your_secret
```

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
