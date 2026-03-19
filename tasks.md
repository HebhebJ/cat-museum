# tasks.md

Use statuses: `backlog | active | review | done | blocked`

## Phase 1 - Foundation and design direction

## TASK-001 - Finalize project planning docs
- status: done
- owner: planner
- depends_on: none
- priority: high
- files: plan.md, specs.md, tasks.md
- spec_refs: SPEC-001, SPEC-002, SPEC-003, SPEC-004, SPEC-005, SPEC-006, SPEC-007, SPEC-008, SPEC-009, SPEC-010
- arch_refs: System Overview
- acceptance:
  - [x] Planning scope, page specs, and phased task breakdown are documented.
  - [x] Docs are clear enough for architecture and builder handoff.
- verification:
  - [x] Review pass completed.

## TASK-002 - Establish visual direction and homepage composition
- status: done
- owner: builder
- depends_on: TASK-001
- priority: high
- files: app/*, components/*, styles/*
- spec_refs: SPEC-001, SPEC-008
- arch_refs: System Overview
- acceptance:
  - [ ] Visual direction is implemented for typography, color palette, spacing, and hero treatment.
  - [ ] Homepage section structure matches the intended museum-style experience.
  - [ ] Design choices create a strong first impression without overcomplicating interactions.
- verification:
  - [ ] Responsive review completed on mobile and desktop.
  - [ ] Visual consistency review completed.

## TASK-003 - Build global layout, header, footer, and navigation shell
- status: done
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

## TASK-004 - Define and seed the local cat content dataset
- status: review
- owner: builder
- depends_on: TASK-001
- priority: high
- files: data/*, lib/*
- spec_refs: SPEC-009, SPEC-004, SPEC-003
- arch_refs: Data Model / Storage
- acceptance:
  - [ ] A reusable local dataset exists for at least 8 curated cat entries.
  - [ ] Each entry includes enough metadata for cards, regions, and detail pages.
  - [ ] Data shape supports future expansion without major refactor.
- verification:
  - [ ] Data schema spot check completed.
  - [ ] Sample entries render in development without hardcoded page content.

## Phase 2 - Core page implementation

## TASK-005 - Implement homepage
- status: done
- owner: builder
- depends_on: TASK-002, TASK-003, TASK-004
- priority: high
- files: app/page.*, components/home/*
- spec_refs: SPEC-001, SPEC-008
- arch_refs: System Overview
- acceptance:
  - [ ] Homepage includes hero, featured content, and cross-links into discovery pages.
  - [ ] Homepage reflects the museum concept clearly above the fold.
  - [ ] Homepage sections are responsive and visually polished.
- verification:
  - [ ] Homepage QA checklist completed.
  - [ ] Cross-link navigation test completed.

## TASK-006 - Implement collections / explore page with filters
- status: review
- owner: builder
- depends_on: TASK-003, TASK-004
- priority: high
- files: app/collections/*, components/collections/*
- spec_refs: SPEC-002, SPEC-009
- arch_refs: System Overview, Data Model / Storage
- acceptance:
  - [ ] Collections page renders entry cards from the dataset.
  - [ ] Visitors can filter and/or search entries.
  - [ ] Empty state is handled cleanly.
- verification:
  - [ ] Filter interaction test completed.
  - [ ] Card-to-detail navigation test completed.

## TASK-007 - Implement breed detail route and exhibit page template
- status: review
- owner: builder
- depends_on: TASK-003, TASK-004
- priority: high
- files: app/cats/[slug]/*, components/cat-detail/*
- spec_refs: SPEC-003, SPEC-009, SPEC-010
- arch_refs: System Overview, Data Model / Storage
- acceptance:
  - [ ] Dynamic route resolves valid entries from the local dataset.
  - [ ] Detail page shows hero content, facts, and story sections.
  - [ ] Invalid slugs render a not-found state.
- verification:
  - [ ] Valid route test completed.
  - [ ] Invalid route test completed.

## TASK-008 - Implement regions page for geographic browsing
- status: review
- owner: builder
- depends_on: TASK-003, TASK-004
- priority: medium
- files: app/regions/*, components/regions/*
- spec_refs: SPEC-004, SPEC-009
- arch_refs: System Overview, Data Model / Storage
- acceptance:
  - [ ] Regions page groups entries by world region.
  - [ ] Each region section includes contextual copy and linked entries.
  - [ ] The page feels curated rather than purely data-driven.
- verification:
  - [ ] Region grouping review completed.
  - [ ] Region-to-detail link test completed.

## TASK-009 - Implement about the museum page
- status: review
- owner: builder
- depends_on: TASK-003
- priority: medium
- files: app/about/*, components/about/*
- spec_refs: SPEC-005, SPEC-008
- arch_refs: System Overview
- acceptance:
  - [ ] About page explains the museum concept and curatorial voice.
  - [ ] Page includes at least two supporting sections beyond the intro.
  - [ ] Page styling matches the rest of the site.
- verification:
  - [ ] Content clarity review completed.
  - [ ] Responsive layout check completed.

## TASK-010 - Implement visit / contact page
- status: review
- owner: builder
- depends_on: TASK-003
- priority: medium
- files: app/visit/*, components/visit/*
- spec_refs: SPEC-006, SPEC-008
- arch_refs: System Overview
- acceptance:
  - [ ] Visit/contact page is intentionally themed and complete.
  - [ ] Page provides at least one clear guidance or contact element.
  - [ ] Page fits the digital museum concept.
- verification:
  - [ ] Content/action review completed.
  - [ ] Responsive layout check completed.

## Phase 3 - Polish, quality, and launch readiness

## TASK-011 - Add shared metadata, not-found handling, and route polish
- status: review
- owner: builder
- depends_on: TASK-005, TASK-006, TASK-007, TASK-008, TASK-009, TASK-010
- priority: medium
- files: app/not-found.*, app/**/page.*, app/layout.*, lib/*
- spec_refs: SPEC-003, SPEC-010
- arch_refs: System Overview
- acceptance:
  - [ ] Core pages include meaningful metadata.
  - [ ] Not-found experience is themed and functional.
  - [ ] Route-level polish is consistent across the site.
- verification:
  - [ ] Metadata spot check completed.
  - [ ] Broken-route QA completed.

## TASK-012 - Accessibility and responsive QA pass
- status: backlog
- owner: reviewer
- depends_on: TASK-011
- priority: high
- files: app/*, components/*
- spec_refs: SPEC-001, SPEC-002, SPEC-003, SPEC-004, SPEC-005, SPEC-006, SPEC-007, SPEC-008, SPEC-010
- arch_refs: Non-functional Requirements
- acceptance:
  - [ ] Core pages are usable on mobile, tablet, and desktop.
  - [ ] Keyboard navigation works for interactive elements.
  - [ ] Heading structure and alt text meet baseline accessibility expectations.
- verification:
  - [ ] Manual responsive QA completed.
  - [ ] Accessibility checklist completed.

## TASK-013 - Final visual polish and content consistency pass
- status: done
- owner: reviewer
- depends_on: TASK-012
- priority: medium
- files: app/*, components/*, data/*
- spec_refs: SPEC-001, SPEC-002, SPEC-003, SPEC-004, SPEC-005, SPEC-006, SPEC-008
- arch_refs: Non-functional Requirements
- acceptance:
  - [ ] Visual rhythm, imagery, and copy tone are cohesive across all pages.
  - [ ] Placeholder content is cleaned up or intentionally presented.
  - [ ] Site feels launch-ready for a first showcase version.
- verification:
  - [ ] End-to-end review completed.
  - [ ] Stakeholder/demo review completed..