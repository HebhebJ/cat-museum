# Architecture - Cat Museum Website

## System Overview

Cat Museum is a content-first multi-page website built with **Next.js App Router**. The site presents curated cat stories, breeds, regional highlights, and exhibition-style feature pages with a strong visual design and smooth but lightweight interactions.

The implementation target is a practical marketing/editorial site rather than a complex platform:
- **Server-rendered pages by default** for SEO and performance
- **Static or revalidated content** where possible
- **Minimal client-side JavaScript** limited to interactive UI islands
- **Local content/data source first** so the site can ship without backend complexity

Primary goals:
- Deliver a beautiful museum-like browsing experience
- Support multiple distinct pages and collections
- Maintain excellent accessibility and SEO fundamentals
- Keep architecture simple enough for fast student-friendly implementation

---

## App Structure

### Framework
- **Next.js 15+** with **App Router**
- **TypeScript** throughout
- **React Server Components by default**
- **Client Components only when interaction requires them**

### Recommended top-level structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
  (museum)/
    about/page.tsx
    exhibits/page.tsx
    exhibits/[slug]/page.tsx
    breeds/page.tsx
    breeds/[slug]/page.tsx
    world/page.tsx
    visit/page.tsx
  api/
    featured-cats/route.ts   # optional lightweight JSON endpoint if needed
components/
  layout/
  navigation/
  sections/
  cards/
  ui/
  exhibits/
  breeds/
lib/
  data/
  seo/
  utils/
content/
  exhibits/
  breeds/
  regions/
public/
  images/
  icons/
```

### Rendering strategy
- **Home page**: static or ISR
- **Collection pages** (`/exhibits`, `/breeds`, `/world`): static or ISR
- **Detail pages** (`/exhibits/[slug]`, `/breeds/[slug]`): static generation via `generateStaticParams`
- **Purely decorative interactions** (filters, tabs, gallery controls, carousel): client-side only for the relevant component

---

## Routing Map

### Core routes

| Route | Purpose | Rendering |
|---|---|---|
| `/` | Immersive landing page with hero, featured exhibits, highlights | Static / ISR |
| `/about` | Museum concept, mission, editorial framing | Static |
| `/exhibits` | Main gallery/exhibitions listing | Static / ISR |
| `/exhibits/[slug]` | Exhibit detail page for a featured cat story/theme | Static |
| `/breeds` | Breed collection page | Static / ISR |
| `/breeds/[slug]` | Breed detail page | Static |
| `/world` | Cats by geography/culture overview | Static / ISR |
| `/visit` | Practical museum-style CTA/contact/visit info page | Static |

### Optional enhancement routes
- `/search` for client-side filtering/search if scope allows
- `/api/featured-cats` only if a small dynamic JSON feed is useful for demos or progressive enhancement
- `not-found.tsx` for custom 404 museum-themed page

---

## Data / Content Model

The preferred first implementation is **file-based content** stored in the repo. This avoids CMS overhead while keeping the content structured enough for reuse.

### Content entities

#### 1. Exhibit
Represents a featured museum-like story, theme, or curated showcase.

Suggested fields:
- `slug`
- `title`
- `subtitle`
- `summary`
- `heroImage`
- `galleryImages[]`
- `region`
- `tags[]`
- `eraOrTheme`
- `highlightFacts[]`
- `body` or `sections[]`
- `seo`:
  - `title`
  - `description`
  - `ogImage`
- `featured` (boolean)

#### 2. Breed
Represents a cat breed entry.

Suggested fields:
- `slug`
- `name`
- `originCountry`
- `temperament[]`
- `lifespan`
- `weightRange`
- `coat`
- `description`
- `traits[]`
- `heroImage`
- `galleryImages[]`
- `seo`

#### 3. Region Highlight
Represents geography-based sections for the world page.

Suggested fields:
- `slug`
- `name`
- `headline`
- `description`
- `image`
- `featuredCats[]`
- `culturalNotes[]`

#### 4. Site Settings
Shared lightweight site metadata.

Suggested fields:
- site name
- site URL
- default SEO description
- social preview image
- navigation links
- footer links

### Data storage recommendation
Choose one of these lightweight approaches:
1. **TypeScript data objects** in `lib/data/*.ts` for fastest delivery
2. **MDX/content files** in `content/` if the builder wants richer editorial content

Preferred practical starting point:
- Begin with **typed TypeScript seed data**
- Only move to MDX if content authoring becomes painful

### Data access layer
Create small repository-style helpers in `lib/data/`:
- `getFeaturedExhibits()`
- `getAllExhibits()`
- `getExhibitBySlug(slug)`
- `getAllBreeds()`
- `getBreedBySlug(slug)`
- `getWorldRegions()`

These helpers should:
- Return already-shaped UI-friendly data
- Centralize sorting/filtering rules
- Avoid leaking raw data formats into page components

---

## Component Boundaries

### Layout components
Shared structural building blocks.
- `SiteHeader`
- `SiteNav`
- `SiteFooter`
- `PageShell`
- `Section`

### Page-section components
Composed sections used by pages.
- `HeroSection`
- `FeaturedExhibitsSection`
- `BreedHighlightsSection`
- `WorldMapSection` or `RegionHighlightsSection`
- `VisitCTASection`
- `TimelineSection` (optional)

### Domain components
Museum-specific content presentation.
- `ExhibitCard`
- `ExhibitHero`
- `ExhibitGallery`
- `BreedCard`
- `BreedStats`
- `RegionSpotlightCard`
- `FactList`

### Generic UI components
Simple reusable primitives.
- `Button`
- `LinkButton`
- `Card`
- `Badge`
- `Container`
- `ImageFrame`
- `Heading`

### Client component rules
Use `"use client"` only for:
- interactive gallery/carousel controls
- animated tabs/filters
- mobile nav toggle
- optional search/filter UI

Do **not** make whole pages client components just to support a small interaction.

---

## Styling / Design System Direction

A small, coherent design system is enough.

Recommended visual direction:
- elegant editorial typography
- warm gallery/museum-inspired palette
- large immersive imagery
- generous whitespace
- restrained motion for polish

Implementation guidance:
- Use a single global token source in CSS variables
- Limit the number of font families to 1 display + 1 body max
- Prefer composable utility classes or lightweight component-scoped styling
- Keep hover/motion decorative, not essential for understanding

---

## Performance Baseline

Performance should be treated as a product feature.

### Requirements
- Prefer server rendering and static generation
- Use `next/image` for all content imagery
- Size images deliberately and provide responsive `sizes`
- Avoid large animation libraries unless clearly justified
- Defer below-the-fold media where possible
- Keep client bundles small by isolating interactive islands

### Practical targets
- Fast first load on mid-range mobile devices
- No obvious layout shifts in hero or card grids
- Good Lighthouse baseline for Performance/Best Practices/SEO/Accessibility

### Builder notes
- Do not autoplay heavy video backgrounds in V1
- Avoid shipping unnecessary icon packs or giant UI libraries
- Prefer CSS transitions over JS-heavy animation for common effects

---

## Accessibility Baseline

Accessibility is non-negotiable for a museum/content site.

### Requirements
- Semantic heading hierarchy with one `h1` per page
- Keyboard-accessible navigation and interactive controls
- Visible focus states
- Sufficient color contrast for text and controls
- Alt text for meaningful images; empty alt for decorative images
- Landmarks: `header`, `main`, `nav`, `footer`
- Form controls on `/visit` must have labels and clear errors

### Media guidance
- If image galleries use thumbnails/buttons, they must be keyboard operable
- Motion should respect `prefers-reduced-motion`
- Do not rely on hover only for critical information

---

## SEO Baseline

The site is highly SEO-friendly by nature if metadata is handled properly.

### Requirements
- Use Next.js metadata API per route
- Unique title and description for each main page
- Open Graph metadata for home and detail pages
- Canonical URL support from site settings
- Clean readable slugs
- Structured internal linking between exhibits, breeds, and world sections

### Recommended metadata helpers
In `lib/seo/` create:
- `siteMetadata`
- `buildMetadata({ title, description, image, pathname })`

### Optional enhancements
- JSON-LD for website and article/collection-style pages
- autogenerated sitemap and robots support

---

## Error Handling / Empty States

This site does not require enterprise-grade resilience, but it should fail gracefully.

### Expected handling
- Invalid exhibit/breed slug -> `notFound()`
- Empty collections -> show curated empty state, not blank layout
- Missing optional images -> fallback placeholder image or alternate layout
- Data helpers should validate required fields in development

---

## Security Notes

Risk is low because this is mostly a public content site.

### Baseline practices
- No secrets in client code
- Validate and sanitize any future form inputs
- Avoid dangerously setting raw HTML unless content source is trusted
- If adding API routes, only expose non-sensitive content data

---

## Testing / Verification Strategy

Testing should match project size.

### Recommended scope
- Unit tests for data helpers and utility functions
- Component tests for critical reusable UI blocks if test setup exists
- End-to-end smoke tests for key navigation paths

### Critical user flows to verify
- Landing page loads correctly
- Navigation works on mobile and desktop
- Exhibit detail pages render the correct content
- Breed detail pages render the correct content
- Visit page form or CTA area is usable
- 404 handling works for invalid slugs

---

## Deployment Notes

### Recommended platform
- **Vercel** is the default deployment target for easiest Next.js hosting

### Deployment assumptions
- Static assets served from `public/`
- No database required in V1
- Environment variables only needed for optional future integrations

### Release guidance
- Deploy preview per branch/PR
- Production deploy from main branch after basic smoke validation
- If ISR is used, keep revalidation windows simple and documented

---

## Open Decisions for Builders

Builders should align on these before implementation grows:
1. **Data source choice**: TypeScript seed data first, MDX optional later
2. **Styling approach**: keep it consistent and avoid mixing multiple paradigms
3. **Interaction scope**: choose a few polished interactions rather than many flashy ones
4. **Image sourcing**: ensure usage rights and consistent aspect ratios for curated visuals

---

## Key Architecture Decisions

1. **App Router + server-first rendering** for performance and SEO
2. **File-based content model** to avoid backend/CMS overhead in V1
3. **Typed data helpers** as the single content access layer
4. **Interactive islands only** to prevent client bundle bloat
5. **Reusable page-section components** so multiple pages feel cohesive without duplication
