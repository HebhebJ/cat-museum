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
- Do not block rendering with unnecessary client-side data fetching

Practical rule: if an interaction can be done with CSS or server-rendered markup, prefer that over a client-heavy abstraction.

---

## SEO Standards

- Every route must define meaningful metadata
- Titles and descriptions should be specific, not duplicated boilerplate
- Use descriptive headings and readable URLs
- Ensure internal links connect related exhibits, breeds, and regional content
- Important pages should not depend on client-side rendering to expose core content

---

## Testing Standards

Testing should be proportionate to project size.

### Minimum expectations
- Data helpers: unit tested if they contain non-trivial shaping/filtering logic
- Critical reusable UI components: basic render/state tests where feasible
- Key routes: end-to-end smoke coverage

### Must-cover flows
- Home page renders hero and featured sections
- Nav works on desktop and mobile
- Dynamic exhibit pages resolve valid slugs and reject invalid ones
- Dynamic breed pages resolve valid slugs and reject invalid ones
- Visit/about pages render expected core content

### Manual QA expectations
Before merge or release, verify:
- keyboard navigation works
- focus states are visible
- mobile layout is usable
- no obvious layout shifts or broken images
- metadata and social preview basics are set

---

## Quality Gates

A change is ready for review only if:
- it follows the agreed folder/component boundaries
- TypeScript types are reasonable and not bypassed casually
- no obvious accessibility regression is introduced
- desktop and mobile layouts are checked
- there are no broken routes or dead-end links
- linting/tests (if configured) pass

A feature is ready for merge only if:
- acceptance criteria for the slice are met
- key user path has been manually exercised
- visual polish is at least consistent, even if not fully perfected
- builders did not introduce unnecessary architectural complexity

---

## Practical Constraints / Anti-Patterns

Avoid these common mistakes:
- turning the whole app into client-rendered React for convenience
- mixing too many styling systems at once
- adding a CMS/backend before content volume justifies it
- over-animating the interface
- creating giant untyped data blobs directly inside page files
- importing large third-party libraries for tiny UI needs

---

## Preferred Builder Defaults

When unsure, choose the simpler option:
- server component over client component
- typed local data over remote API
- reusable section component over duplicated page markup
- accessible HTML/CSS over fancy custom interaction
- polished small scope over ambitious messy scope
