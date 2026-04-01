# Local CMS Implementation Plan — SkyZep

## Overview

Build a fully functional local CMS for the SkyZep Next.js website using:
- **Storage**: JSON files in a `data/` directory (flat-file, no database server needed)
- **Admin UI**: Custom `/admin` route built in Next.js with Tailwind CSS matching the site's luxury dark theme
- **Image storage**: Local filesystem (`public/images/uploads/`)
- **Auth**: Simple password-based session (env var `CMS_PASSWORD`, cookie-based)
- **API**: Next.js App Router API routes under `/api/cms/`

---

## Architecture

```
skyzep/
├── data/                          # CMS content (JSON files)
│   ├── site-settings.json         # Site config, metadata, socials
│   ├── nav.json                   # Navigation links
│   ├── footer.json                # Footer content
│   ├── services.json              # Main services (jets, yachts, villas)
│   ├── additional-services.json   # Extra services (5 items)
│   ├── testimonials.json          # Client testimonials
│   ├── destinations.json          # Destination showcase items
│   ├── values.json                # About page values
│   ├── stats.json                 # About page statistics
│   ├── trust-bar.json             # Home page trust bar items
│   ├── process-steps.json         # Services page process steps
│   ├── contact-form.json          # Form config (labels, options, messages)
│   ├── 404.json                   # Not found page content
│   └── pages/                     # Per-page content sections
│       ├── home.json              # Hero, AboutSnippet, ServicesPreview, CTA
│       ├── services.json          # ServiceHero, AdditionalServices section titles
│       ├── about.json             # AboutHero, OurStory, CTA
│       └── contact.json           # Contact hero, form section, info section
├── src/
│   ├── app/
│   │   ├── admin/                 # Admin panel routes
│   │   │   ├── layout.tsx         # Admin layout with sidebar + auth guard
│   │   │   ├── page.tsx           # Admin dashboard (content overview)
│   │   │   ├── login/page.tsx     # Admin login page
│   │   │   └── [collection]/      # Dynamic CRUD pages
│   │   │       └── page.tsx       # Edit/manage a content collection
│   │   └── api/
│   │       └── cms/
│   │           ├── auth/          # POST login, POST logout
│   │           ├── content/       # GET/PUT for JSON collections
│   │           ├── upload/        # POST image upload
│   │           └── images/        # GET list images, DELETE image
│   ├── lib/
│   │   ├── cms.ts                 # Core CMS read/write utilities (fs-based)
│   │   ├── cms-auth.ts            # Auth helpers (hash check, session)
│   │   └── constants.ts           # Updated: imports from CMS data as fallback
│   └── components/
│       └── admin/                 # Admin UI components
│           ├── Sidebar.tsx        # Navigation sidebar
│           ├── ContentEditor.tsx  # Generic JSON content editor form
│           ├── ImageUploader.tsx  # Drag-and-drop image upload
│           ├── RichListEditor.tsx # Editable list (services, testimonials, etc.)
│           └── PageEditor.tsx     # Page-specific section editor
└── .env.local                     # CMS_PASSWORD=your-secret-password
```

---

## Step-by-Step Implementation

### Phase 1: Data Layer (CMS Storage)

#### Step 1.1 — Create `data/` directory with all JSON files

Migrate all hardcoded content from `src/lib/constants.ts` and inline component data into JSON files. Each file matches the existing TypeScript interfaces.

**Files to create:**

| File | Source | Schema |
|------|--------|--------|
| `data/site-settings.json` | `SITE_CONFIG` + layout.tsx metadata | `{ name, tagline, description, email, phone, whatsapp, whatsappMessage, address, socials: { instagram, linkedin, twitter }, metadata: { title, description, keywords, ogTitle, ogDescription } }` |
| `data/nav.json` | `NAV_LINKS` | `[{ label, href }]` |
| `data/footer.json` | Footer.tsx inline | `{ headings: { navigation, contact, followUs }, legalLinks: [{ label, href }] }` |
| `data/services.json` | `SERVICES` | `[{ id, title, subtitle, description, image, features: [] }]` |
| `data/additional-services.json` | `ADDITIONAL_SERVICES` | `[{ title, description, icon }]` |
| `data/testimonials.json` | `TESTIMONIALS` | `[{ quote, name, title }]` |
| `data/destinations.json` | `DESTINATIONS` | `[{ name, image }]` |
| `data/values.json` | `VALUES` | `[{ title, description, icon }]` |
| `data/stats.json` | `STATS` | `[{ value, suffix, label }]` |
| `data/trust-bar.json` | TrustBar.tsx inline | `[{ value, label }]` |
| `data/process-steps.json` | ProcessSection.tsx inline | `[{ number, title, description }]` |
| `data/contact-form.json` | ContactForm.tsx inline | `{ fields: [...], serviceOptions: [...], validationMessages: {...}, successMessage: {...} }` |
| `data/404.json` | not-found.tsx | `{ number, heading, description, ctaLabel, ctaLink }` |
| `data/pages/home.json` | HeroSection + AboutSnippet + ServicesPreview + CTA inline | See below |
| `data/pages/services.json` | ServiceHero + AdditionalServices section headers + CTA | See below |
| `data/pages/about.json` | AboutHero + OurStory + CTA | See below |
| `data/pages/contact.json` | Contact hero + form section + contact info | See below |

**Page JSON schemas:**

`data/pages/home.json`:
```json
{
  "hero": {
    "image": "/images/hero/hero-jet.jpg",
    "imageAlt": "Private jet luxury travel",
    "eyebrow": "Ultra-Premium Concierge",
    "tagline": "Where Extraordinary Journeys Begin",
    "ctaLabel": "Request a Consultation",
    "ctaLink": "/contact"
  },
  "aboutSnippet": {
    "image": "/images/about/about-story.jpg",
    "imageAlt": "Luxury travel experience",
    "eyebrow": "About SkyZep",
    "heading": "A Legacy of Extraordinary Service",
    "paragraph1": "...",
    "paragraph2": "...",
    "ctaLabel": "Learn More About Us",
    "ctaLink": "/about"
  },
  "servicesPreview": {
    "sectionLabel": "Our Services",
    "sectionTitle": "Curated Luxury, Delivered Flawlessly",
    "sectionDescription": "...",
    "ctaText": "Discover More"
  },
  "cta": {
    "eyebrow": "Begin Your Journey",
    "heading": "Ready to Experience the Extraordinary?",
    "description": "...",
    "primaryCtaLabel": "Request a Consultation",
    "primaryCtaLink": "/contact",
    "secondaryCtaLabel": "Explore Services",
    "secondaryCtaLink": "/services"
  }
}
```

`data/pages/services.json`:
```json
{
  "hero": {
    "image": "/images/hero/hero-yacht.jpg",
    "imageAlt": "Luxury yacht services",
    "eyebrow": "SkyZep Services",
    "heading": "Our Services",
    "subheading": "..."
  },
  "additionalServicesSection": {
    "sectionLabel": "Also Available",
    "sectionTitle": "Beyond the Horizon",
    "sectionDescription": "..."
  },
  "processSection": {
    "sectionLabel": "Our Process",
    "sectionTitle": "Seamless from Start to Finish",
    "sectionDescription": "..."
  },
  "cta": { /* same structure as home CTA */ }
}
```

`data/pages/about.json`:
```json
{
  "hero": {
    "image": "/images/about/about-story.jpg",
    "imageAlt": "SkyZep luxury experience",
    "eyebrow": "About SkyZep",
    "heading": "Our Story",
    "subheading": "..."
  },
  "ourStory": {
    "eyebrow": "Who We Are",
    "heading": "Redefining Luxury Travel Since 2016",
    "image": "/images/services/jet-interior.jpg",
    "imageAlt": "Luxury jet interior",
    "paragraph1": "...",
    "paragraph2": "...",
    "paragraph3": "..."
  },
  "valuesSection": {
    "sectionLabel": "Our Values",
    "sectionTitle": "The Principles That Guide Us"
  },
  "cta": { /* same structure */ }
}
```

`data/pages/contact.json`:
```json
{
  "hero": {
    "image": "/images/destinations/monaco.jpg",
    "imageAlt": "Contact SkyZep",
    "eyebrow": "Contact Us",
    "heading": "Begin Your Journey",
    "subheading": "..."
  },
  "formSection": {
    "eyebrow": "Inquiry Form",
    "heading": "Request a Consultation",
    "description": "..."
  },
  "contactInfo": {
    "heading": "Get in Touch",
    "description": "..."
  }
}
```

#### Step 1.2 — Create `src/lib/cms.ts` (CMS utility functions)

Core functions:
```typescript
// Read a JSON collection by name
export function getCollection<T>(name: string): T

// Write/update a JSON collection
export function writeCollection<T>(name: string, data: T): void

// Read a page content file
export function getPageContent<T>(page: string): T

// Write a page content file
export function writePageContent<T>(page: string, data: T): void

// List uploaded images in a directory
export function listImages(subdir: string): string[]

// Save an uploaded image
export function saveImage(subdir: string, file: File): string

// Delete an uploaded image
export function deleteImage(path: string): void
```

All functions use Node.js `fs` module to read/write JSON files from the `data/` directory.

#### Step 1.3 — Update `src/lib/constants.ts`

Change from hardcoded values to CMS-driven imports with fallbacks:

```typescript
import { getCollection } from "./cms";

// Fallback to hardcoded defaults if JSON files don't exist yet
export const SITE_CONFIG = getCollection("site-settings") ?? { /* existing defaults */ };
export const NAV_LINKS = getCollection("nav") ?? [ /* existing defaults */ ];
export const SERVICES = getCollection("services") ?? [ /* existing defaults */ ];
// ... etc for all collections
```

This ensures backward compatibility — the site works with or without the JSON files.

---

### Phase 2: API Routes

#### Step 2.1 — Auth API (`src/app/api/cms/auth/route.ts`)

- `POST /api/cms/auth` — Login with password, sets httpOnly cookie session
- `DELETE /api/cms/auth` — Logout, clears cookie
- Session: hash the password + timestamp, store in cookie. Validate on each CMS API request.

#### Step 2.2 — Content API (`src/app/api/cms/content/route.ts`)

- `GET /api/cms/content?collection=services` — Read a JSON collection
- `PUT /api/cms/content?collection=services` — Write/update a JSON collection (requires auth)

#### Step 2.3 — Page Content API (`src/app/api/cms/content/page/route.ts`)

- `GET /api/cms/content/page?page=home` — Read page content
- `PUT /api/cms/content/page?page=home` — Write page content (requires auth)

#### Step 2.4 — Upload API (`src/app/api/cms/upload/route.ts`)

- `POST /api/cms/upload` — Upload image file, saves to `public/images/uploads/`, returns path (requires auth)

#### Step 2.5 — Images API (`src/app/api/cms/images/route.ts`)

- `GET /api/cms/images?dir=services` — List images in a directory
- `DELETE /api/cms/images?path=...` — Delete an image (requires auth)

---

### Phase 3: Admin Panel UI

#### Step 3.1 — Admin Layout (`src/app/admin/layout.tsx`)

- Sidebar navigation listing all content collections and pages
- Dark luxury theme matching the site (navy bg, cream/gold accents)
- Auth guard: check for session cookie, redirect to `/admin/login` if not authenticated
- Separate from the main site layout (no navbar/footer)

#### Step 3.2 — Login Page (`src/app/admin/login/page.tsx`)

- Simple password input form
- Calls `POST /api/cms/auth`
- Redirects to `/admin` on success

#### Step 3.3 — Dashboard (`src/app/admin/page.tsx`)

- Overview cards for each content collection showing item count
- Quick links to edit each collection
- Recent activity / last modified timestamps

#### Step 3.4 — Collection Editor (`src/app/admin/[collection]/page.tsx`)

A dynamic route that handles editing any content collection:

**For list collections** (services, testimonials, destinations, values, stats, nav, additional-services, process-steps, trust-bar):
- Display all items in a list
- Add/edit/delete individual items via inline forms or modal dialogs
- Drag-to-reorder (optional, stretch goal)

**For singleton collections** (site-settings, footer, contact-form, 404):
- Single form with all fields
- Save button that writes the entire JSON

#### Step 3.5 — Page Editor (`src/app/admin/pages/[page]/page.tsx`)

- Route: `/admin/pages/home`, `/admin/pages/services`, `/admin/pages/about`, `/admin/pages/contact`
- Tab-based UI showing each section (hero, aboutSnippet, cta, etc.)
- Text fields for text content, image picker for image fields

#### Step 3.6 — Image Manager (`src/app/admin/images/page.tsx`)

- Grid view of all uploaded images
- Upload new images via drag-and-drop
- Copy image path to clipboard
- Delete images

#### Step 3.7 — Reusable Admin Components

- `Sidebar.tsx` — Navigation with collection links, collapsible sections
- `ContentEditor.tsx` — Generic form that renders inputs based on JSON schema (text, textarea, number, select)
- `RichListEditor.tsx` — For array-based collections: add/remove/reorder items, inline editing
- `ImageUploader.tsx` — Drag-and-drop file upload with preview, calls upload API
- `PageEditor.tsx` — Section-based editor for page content files

---

### Phase 4: Frontend Integration

#### Step 4.1 — Update all page files to use CMS data

Replace hardcoded imports from `constants.ts` with CMS data reads:

- `src/app/page.tsx` — Use `getPageContent("home")` + collections
- `src/app/about/page.tsx` — Use `getPageContent("about")` + collections
- `src/app/services/page.tsx` — Use `getPageContent("services")` + collections
- `src/app/contact/page.tsx` — Use `getPageContent("contact")` + collections

#### Step 4.2 — Update all components to accept CMS data as props

Components currently import from `constants.ts` directly. Update them to receive data via props from the page files:

- `HeroSection.tsx` — Accept hero content as prop
- `TrustBar.tsx` — Accept trust bar items as prop
- `ServicesPreview.tsx` — Accept services + section content as props
- `AboutSnippet.tsx` — Accept about snippet content as prop
- `Testimonials.tsx` — Accept testimonials as prop
- `DestinationsShowcase.tsx` — Accept destinations as prop
- `CTASection.tsx` — Accept CTA content as prop
- `ServiceHero.tsx` — Accept hero content as prop
- `AdditionalServices.tsx` — Accept services + section content as props
- `ProcessSection.tsx` — Accept steps + section content as props
- `AboutHero.tsx` — Accept hero content as prop
- `OurStory.tsx` — Accept story content as prop
- `Values.tsx` — Accept values + section content as props
- `Stats.tsx` — Accept stats as prop
- `Navbar.tsx` — Accept site config + nav links as props
- `Footer.tsx` — Accept site config + nav links + footer content as props
- `ContactForm.tsx` — Accept form config as prop
- `ContactInfo.tsx` — Accept contact info as prop

#### Step 4.3 — Update layout.tsx metadata

Use `getCollection("site-settings")` to populate the metadata export.

#### Step 4.4 — Update not-found.tsx

Use `getCollection("404")` for the 404 page content.

---

### Phase 5: Environment & Config

#### Step 5.1 — Create `.env.local`

```
CMS_PASSWORD=your-secret-password-here
```

#### Step 5.2 — Update `.gitignore`

Add:
```
# CMS data (optional - you may want to commit this)
data/
public/images/uploads/
```

#### Step 5.3 — Create seed script (`scripts/seed-cms.ts`)

A one-time script that populates all JSON data files from the current hardcoded constants, so the initial migration is seamless.

---

## Implementation Order

1. **Create data layer** — `data/` JSON files + `src/lib/cms.ts` + seed script
2. **Create auth system** — `cms-auth.ts` + auth API route + login page
3. **Create API routes** — content, page content, upload, images
4. **Build admin UI** — layout, sidebar, dashboard, collection editors, page editors, image manager
5. **Integrate frontend** — update pages and components to read from CMS
6. **Test end-to-end** — edit content in admin → verify changes on site

---

## Key Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Storage | JSON files | User requested, zero dependencies, easy to version control and backup |
| Auth | Password + httpOnly cookie | Simple, sufficient for local/single-user CMS |
| Admin framework | Raw React (no extra libs) | Keep dependencies minimal, use existing Tailwind |
| Content fetching | Server-side `fs.readFileSync` | Simple, works in Server Components, no client bundle bloat |
| Image upload | `formData` → API route → `fs.writeFile` | Standard file upload pattern |
| Admin styling | Tailwind with site theme | Consistent look, no new CSS framework |

---

## Files to Create (Summary)

| # | File | Purpose |
|---|------|---------|
| 1 | `data/site-settings.json` | Site config + metadata |
| 2 | `data/nav.json` | Navigation links |
| 3 | `data/footer.json` | Footer content |
| 4 | `data/services.json` | Main services |
| 5 | `data/additional-services.json` | Extra services |
| 6 | `data/testimonials.json` | Client testimonials |
| 7 | `data/destinations.json` | Destinations |
| 8 | `data/values.json` | About values |
| 9 | `data/stats.json` | About stats |
| 10 | `data/trust-bar.json` | Home trust bar |
| 11 | `data/process-steps.json` | Services process |
| 12 | `data/contact-form.json` | Form config |
| 13 | `data/404.json` | 404 page content |
| 14 | `data/pages/home.json` | Home page sections |
| 15 | `data/pages/services.json` | Services page sections |
| 16 | `data/pages/about.json` | About page sections |
| 17 | `data/pages/contact.json` | Contact page sections |
| 18 | `src/lib/cms.ts` | CMS read/write utilities |
| 19 | `src/lib/cms-auth.ts` | Auth helpers |
| 20 | `src/app/api/cms/auth/route.ts` | Auth API |
| 21 | `src/app/api/cms/content/route.ts` | Content CRUD API |
| 22 | `src/app/api/cms/content/page/route.ts` | Page content API |
| 23 | `src/app/api/cms/upload/route.ts` | Image upload API |
| 24 | `src/app/api/cms/images/route.ts` | Image list/delete API |
| 25 | `src/app/admin/layout.tsx` | Admin layout + auth guard |
| 26 | `src/app/admin/page.tsx` | Admin dashboard |
| 27 | `src/app/admin/login/page.tsx` | Admin login |
| 28 | `src/app/admin/[collection]/page.tsx` | Collection editor |
| 29 | `src/app/admin/pages/[page]/page.tsx` | Page content editor |
| 30 | `src/app/admin/images/page.tsx` | Image manager |
| 31 | `src/components/admin/Sidebar.tsx` | Admin sidebar |
| 32 | `src/components/admin/ContentEditor.tsx` | Generic content form |
| 33 | `src/components/admin/RichListEditor.tsx` | List editor |
| 34 | `src/components/admin/ImageUploader.tsx` | Image upload component |
| 35 | `src/components/admin/PageEditor.tsx` | Page section editor |
| 36 | `scripts/seed-cms.ts` | Seed JSON from constants |
| 37 | `.env.local` | CMS password |

**Total: ~37 new files + modifications to ~25 existing files**
