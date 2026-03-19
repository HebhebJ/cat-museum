# Subagent Context Pack

- task_id: TASK-001
- project_dir: /home/iheb/.openclaw/workspace/cat-museum
- docs_dir: /home/iheb/.openclaw/workspace/cat-museum

## Task Block (from tasks.md)
## TASK-001 - Bootstrap foundation
- status: backlog
- owner: planner
- depends_on: none
- priority: high
- files: plan.md, architecture.md, standards.md, specs.md
- spec_refs: SPEC-001
- arch_refs: System Overview
- acceptance:
  - [ ] Canonical docs are complete enough for builder handoff
- verification:
  - [ ] Review pass completed

## Required Context

### architecture.md
# architecture.md

## System Overview
- context: Cat Museum Website

## Services / Components
- service: 
  - responsibility:
  - interfaces:

## Data Model / Storage
- 

## Communication Model
- sync APIs:
- async events:

## Non-functional Requirements
- reliability:
- scalability:
- security:
- observability:

## Failure Strategy
- retries:
- idempotency:
- circuit breaking:

## Open Architecture Decisions
- 


### standards.md
# standards.md

## Coding Standards
- naming conventions
- module boundaries
- error handling policy

## API Standards
- versioning
- error response format
- auth requirements

## Testing Standards
- unit coverage expectations
- integration test expectations
- contract tests for service boundaries

## Observability Standards
- required structured logs
- core metrics
- trace propagation policy

## Security Standards
- input validation
- authz/authn checks
- secret management


### specs.md
# specs.md

## Feature Specs

### SPEC-001 - <name>
- summary:
- actors:
- preconditions:
- flow:
- edge cases:
- acceptance criteria:
  - [ ]

## API / Event Contracts
- endpoint/event:
- request/fields:
- response/fields:
- errors:


### plan.md (summary context)
# plan.md

## Project
- title: Cat Museum Website
- created_at: 2026-03-19T03:55:23.321338Z

## Source Prompt
Build a beautiful multi-page website in Next.js for cats from all over the world, like a cat museum. It should include multiple pages, strong visual design, and an engaging user experience.

## Goals
- [ ] Define product/business goals
- [ ] Define technical goals

## Scope
### In scope
- 

### Out of scope
- 

## Assumptions
- 

## Milestones
1. Planning
2. Architecture
3. Specs
4. Build
5. Verification

## Risks
- 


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
