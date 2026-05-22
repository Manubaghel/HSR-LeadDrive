# HSR LeadDrive Frontend Architecture

## Folder Structure
- `app/`: application wiring (routing, app-level composition)
- `pages/`: route-level screens (thin composition layer)
- `features/`: domain modules (types + data + feature-specific logic)
- `components/common/`: reusable layout primitives (`PageHero`, `PageTransition`, `SectionCard`)
- `components/ui/`: low-level design-system components
- `components/<feature>/`: reusable components scoped to a feature
- `lib/`: framework-agnostic helpers and utilities
- `types/`: shared cross-feature types

## Conventions
- Prefer `interface` for public contracts and component props.
- Keep pages mostly declarative: compose from `components/common` + feature components.
- Use barrel exports (`index.ts`) for clean imports from pages/features/components.
- Keep mock/static data under the owning `features/<name>/data` folder.
- Place feature-specific interfaces under `features/<name>/types`.

## Import Guidelines
- Prefer aliases (`@/...`) over relative parent-chain imports.
- Import from barrel files when available:
  - `@/pages`
  - `@/features/leads`
  - `@/features/dashboard`
  - `@/features/analytics`
  - `@/components/common`
  - `@/components/dashboard`
  - `@/components/lead-detail`
  - `@/components/pipeline`
