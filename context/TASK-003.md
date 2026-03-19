# Subagent Context Pack

- task_id: TASK-003
- project_dir: /home/iheb/.openclaw/workspace/cat-museum
- docs_dir: /home/iheb/.openclaw/workspace/cat-museum

## Task Block (from tasks.md)
## TASK-003 - Build global layout, header, footer, and navigation shell
- status: backlog
- owner: builder
- depends_on: TASK-001
- priority: high
- files: app/layout.*, components/navigation/*, components/layout/*
- spec_refs: SPEC-007, SPEC-008, SPEC-010
- arch_refs: System Overview
- acceptance:
  - [ ] Shared layout wraps all pages.
  - [ ] Header contains brand and core navigation links.
  - [ ] Footer contains supporting navigation and museum-themed closing content.
  - [ ] Mobile navigation is usable and keyboard accessible.
- verification:
  - [ ] Navigation smoke test completed across core routes.
  - [ ] Keyboard navigation check completed.

## Required Context

### architecture.md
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
- generous wh

### standards.md
# Standards - Cat Museum Website

## Purpose

These standards are meant to keep implementation consistent, accessible, and easy to maintain without adding unnecessary process. This is a polished content site, not an enterprise platform.

---

## Coding Standards

### Language and framework
- Use **TypeScript** for all app, component, and data-layer code
- Use **Next.js App Router** conventions
- Prefer **React Server Components** unless client interactivity is required

### Naming conventions
- Components: `PascalCase` (`ExhibitCard.tsx`)
- Hooks: `camelCase` with `use` prefix (`useMobileNav.ts`)
- Utilities: `camelCase`
- Route folders: lowercase, kebab-case only when needed
- Slugs: lowercase and hyphenated
- Constants/tokens: descriptive names, avoid cryptic abbreviations

### File conventions
- One main component per file when practical
- Keep files focused; split when a file becomes hard to scan
- Co-locate small component helpers only when they are truly local
- Shared helpers belong in `lib/`
- Shared presentational UI belongs in `components/ui/`

### Module boundaries
- `app/` = routes, metadata, top-level page composition
- `components/` = reusable UI and page sections
- `lib/data/` = content access helpers and seed data shaping
- `lib/seo/` = metadata helpers
- `content/` = optional editorial source files
- Avoid page files containing large hardcoded datasets or giant JSX blocks

### Component design rules
- Prefer props that are explicit and typed
- Keep components presentational unless they truly own interaction state
- Avoid deeply nested prop drilling if a simpler composition pattern works
- Prefer composition over over-generalized mega-components

### Client component rules
- Add `"use client"` only when required
- Do not convert layout/page trees to client components for convenience
- Keep state close to the interactive component that needs it

### Error handling policy
- Fail fast in development for invalid required data
- Use `notFound()` for invalid dynamic slugs
- Show user-friendly empty states for empty collections
- Avoid swallowing errors silently

---

## UI / UX Standards

### Experience principles
- The site should feel like a curated museum, not a generic template
- Prioritize clarity, mood, and readability over decoration overload
- Every page should have a clear entry point, content hierarchy, and next action

### Visual design rules
- Use a consistent color palette defined via tokens
- Keep typography scale intentional and limited
- Use generous spacing to let imagery and content breathe
- Cards, sections, and image frames should share a coherent style language
- Decorative effects must support the theme, not distract from content

### Layout standards
- Use a consistent page container width and section spacing system
- Keep hero sections visually strong but not so tall that they hide all content below
- Maintain rhythm between text-heavy and image-heavy sections
- Avoid sudden layout changes between pages unless purposeful

### Content presentation
- Use short readable paragraphs
- Break dense content into sections, lists, stat blocks, or callouts
- Ensure cards have clear visual hierarchy: title, summary, metadata, CTA if relevant
- Avoid walls of text on detail pages

### Navigation standards
- Primary nav should expose major sections clearly
- Current page or section should be visually indicated where useful
- Mobile navigation must be easy to open, traverse, and dismiss
- Footer should reinforce key links without duplicating clutter

### Motion standards
- Motion should be subtle and purposeful
- Prefer fade, translate, and scale within restrained ranges
- No long, flashy, or blocking entrance animations
- Respect `prefers-reduced-motion`

---

## Accessibility Standards

### Semantic structure
- Exactly one meaningful `h1` per page
- Headings must not skip levels without reason
- Use semantic HTML before adding ARIA
- Landmark elements required: `header`, `nav`, `main`, `footer`

### Keyboard and focus
- All interactive elements must be reachable by keyboard
- Focus indicators must be visible and meet contrast expectations
- No keyboard traps
- Menus, dialogs, and galleries must have predictable keyboard behavior if implemented

### Color and readability
- Text contrast must meet WCAG AA at minimum
- Do not use color alone to communicate critical meaning
- Body text should remain readable on mobile without zooming
- Avoid overly thin fonts for paragraph content

### Images and media
- Meaningful images require useful alt text
- Decorative images should use empty alt text
- Avoid text embedded inside images when possible
- If video or auto-animated media is added later, controls and reduced-motion handling are required

### Forms and validation
- Every input requires a visible label
- Error messages must be specific and associated with the relevant field
- Placeholder text is not a label
- CTA buttons must have descriptive labels

---

## Responsive Design Standards

### Breakpoint guidance
Use a simple mobile-first breakpoint system. Example:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Responsive rules
- Design mobile-first, then enhance for larger screens
- Stack content vertically by default; introduce columns only when space allows
- Keep tap targets comfortably large on mobile
- Do not hide critical content behind hover-only interactions
- Grids should degrade cleanly from 3-4 columns down to 1 column

### Image behavior
- Preserve consistent aspect ratios for galleries/cards
- Avoid unpredictable crop behavior for critical imagery
- Supply responsive image sizes to reduce wasted bandwidth

---

## Performance Standards

- Default to server-rendered/static content
- Minimize client JavaScript
- Use `next/image` instead of raw large images where practical
- Avoid shipping heavyweight animation/UI dependencies without strong value
- Keep above-the-fold content lean
- Do not block rendering with unnecessary client-s

### specs.md
# specs.md

## Product Spec Summary
This V1 is a beautiful, multi-page Next.js website framed as a digital cat museum. The site emphasizes discovery, visual storytelling, and curation over transactional features. Content is primarily static/local for the first implementation pass.

## Core Pages

### SPEC-001 - Homepage / Grand Entrance
- summary: Introduce the Cat Museum concept, establish visual tone, and direct visitors into the main discovery paths.
- actors:
  - First-time visitor
  - Returning visitor
- preconditions:
  - Site loads with global navigation and theme styles available.
- flow:
  - Visitor lands on the homepage.
  - Sees a strong hero section with headline, supporting copy, and a primary CTA.
  - Scrolls through featured exhibits such as highlighted breeds, region spotlights, and museum-style editorial sections.
  - Uses calls-to-action to enter collections, regions, or a featured breed page.
- edge cases:
  - Missing featured items should gracefully fall back to a smaller curated section.
  - Hero imagery failure should not break layout or hide core messaging.
- acceptance criteria:
  - [ ] Homepage includes a visually strong hero with museum-style branding and at least one primary CTA.
  - [ ] Homepage includes at least three distinct sections beyond the hero (e.g. featured breeds, regions, curator note, gallery strip).
  - [ ] Visitors can reach at least two other core pages directly from the homepage body content.
  - [ ] Layout is responsive and remains readable on mobile and desktop.

### SPEC-002 - Collections / Explore Page
- summary: Let visitors browse a curated catalog of cat entries with filtering and easy scanning.
- actors:
  - Visitor exploring cats
- preconditions:
  - Collection data is available locally.
- flow:
  - Visitor opens the collections page.
  - Sees a page header explaining the collection.
  - Browses card-based entries with key metadata such as breed name, region, and short descriptor.
  - Uses filters/search to narrow the list.
  - Opens a specific breed detail page.
- edge cases:
  - No matching filter results should show an empty state with a reset action.
  - Missing images should use a styled fallback placeholder.
- acceptance criteria:
  - [ ] Collections page renders a grid/list of cat entries from local data.
  - [ ] Visitors can filter by at least region and/or trait, or search by name.
  - [ ] Each collection card links to a detail page.
  - [ ] Empty/filter-no-result states are handled gracefully.
  - [ ] The page preserves visual consistency with the homepage.

### SPEC-003 - Breed Detail / Exhibit Detail Page
- summary: Present an individual cat breed or exhibit entry as a rich museum-style story page.
- actors:
  - Visitor seeking detailed information
- preconditions:
  - A valid slug or route parameter resolves to an entry.
- flow:
  - Visitor opens a breed detail page from the collections page, homepage, or regions page.
  - Sees hero media, title, origin/region, summary, and core trait information.
  - Scrolls through sections such as history, personality, care notes, fun facts, and related entries.
  - Uses related links to continue exploring.
- edge cases:
  - Unknown slug should route to a not-found experience.
  - Sparse data should collapse optional sections rather than showing empty placeholders.
- acceptance criteria:
  - [ ] Detail page displays title, origin/region, summary, and at least one rich content section.
  - [ ] Detail page includes structured supporting information such as traits, quick facts, or care notes.
  - [ ] Detail page includes a path to continue discovery, such as related breeds or back-to-collection navigation.
  - [ ] Invalid routes are handled with a proper not-found state.

### SPEC-004 - Regions of the World Page
- summary: Give visitors a geographic way to explore cats from different parts of the world.
- actors:
  - Visitor browsing by geography
- preconditions:
  - Entries have region metadata.
- flow:
  - Visitor opens the regions page.
  - Sees a visually engaging overview of world regions represented in the museum.
  - Selects or scrolls through region sections.
  - Views related cat entries grouped under each region.
  - Navigates into specific breed detail pages.
- edge cases:
  - Regions with few items should still render elegantly.
  - If a region image/accent is unavailable, text-first layout should still work.
- acceptance criteria:
  - [ ] Regions page presents at least three world regions with associated entries.
  - [ ] Each region block includes contextual copy and linked cat items.
  - [ ] Visitors can navigate from a region section to at least one breed detail page.
  - [ ] The page reads as curated exploration, not a raw data dump.

### SPEC-005 - About the Museum Page
- summary: Explain the concept, story, and curatorial point of view behind the Cat Museum.
- actors:
  - Visitor wanting context about the site
- preconditions:
  - Global layout and page shell are available.
- flow:
  - Visitor opens the about page.
  - Reads museum mission, curatorial intent, and site concept.
  - Optionally sees timeline, values, or exhibition approach content.
- edge cases:
  - If timeline/value sections are omitted in V1, the page should still feel complete with core copy.
- acceptance criteria:
  - [ ] About page clearly explains what the Cat Museum is and why it exists.
  - [ ] About page includes at least two supporting sections beyond the page intro.
  - [ ] Page tone supports the premium museum/editorial brand.

### SPEC-006 - Visit / Contact Page
- summary: Provide a playful museum-style visit page adapted for a digital experience, with contact or inquiry information.
- actors:
  - Visitor wanting to get in touch or understand how to explore the site
- preconditions:
  - Global navigation/footer are available.
- flow:
  - Visitor opens the visit/contact page.
  - Sees a themed page that may include museum hours fiction, digital visit tips, and contact details or a contact CTA.
 

### plan.md (summary context)
# plan.md

## Project
- title: Cat Museum Website
- created_at: 2026-03-19T03:55:23.321338Z

## Source Prompt
Build a beautiful multi-page website in Next.js for cats from all over the world, like a cat museum. It should include multiple pages, strong visual design, and an engaging user experience.

## Vision
Create a polished, editorial-style digital museum that celebrates cats from around the world through rich visuals, curated storytelling, and smooth browsing. The site should feel closer to a modern museum exhibition than a generic pet blog.

## Goals
### Product / Experience Goals
- Deliver a memorable multi-page experience centered on global cat breeds and cat culture.
- Make the site visually striking with strong typography, layered imagery, elegant spacing, and tasteful motion.
- Help visitors discover cats by region, breed, and story without feeling lost.
- Present content in a museum-like format: curated collections, featured exhibits, and detailed breed pages.
- Ensure the experience works well on mobile, tablet, and desktop.

### Technical Goals
- Build the website in Next.js using a maintainable component-based structure.
- Ship a first implementation pass with static or local mock data so the site is fast and easy to develop.
- Establish reusable UI patterns for cards, galleries, navigation, page headers, and content sections.
- Support clean routing for multiple pages and future content expansion.
- Bake in baseline accessibility and SEO foundations from the start.

## Scope
### In scope
- Multi-page Next.js website.
- Core pages for Home, Explore/Collections, Breed Detail, World Map or Regions, About the Museum, and Visit/Contact.
- Curated content about cats from multiple regions of the world.
- Beautiful UI with responsive layouts, curated imagery placeholders, polished typography, and subtle animation.
- Reusable design system primitives and shared layout components.
- Static dataset for initial launch (breed metadata, region, hero text, facts, traits, images).
- Basic search/filtering on the collections page.
- Internal navigation, footer, and consistent page-level metadata.
- Accessibility essentials: semantic landmarks, keyboard-accessible navigation, image alt text, sufficient contrast targets.

### Out of scope
- User accounts or authentication.
- CMS integration in the first pass.
- Admin dashboard or content editing interface.
- E-commerce, ticket purchasing, or donations flow.
- Real map GIS integration with geospatial data complexity.
- Multi-language support in the first pass.
- Server-side database or external API dependency for launch.
- Advanced personalization, favoriting, or social features.

## Assumptions
- The first version can use locally defined mock content rather than a live CMS.
- "Cats from all over the world" means showcasing breeds and cat stories grouped by geographic origin/association.
- A visually strong launch matters more than exhaustive factual coverage.
- A small curated set of breeds/regions i

## Output Contract
Return using this header format:
- task_id
- role
- status (done|partial|blocked)
- changed_files
- checks
- spec_match
- standards_match
- next_action
- risks

Then provide a short bullet summary (max 8 bullets).
