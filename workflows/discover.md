# Target-Aware Discovery

Discover only the repository facts needed to implement the requested UI. Let the target surface and screenshot guide the search.

## Steps

1. Read applicable repository instructions such as `AGENTS.md`.
2. Inspect package metadata and app structure.
3. Run discovery scripts when available:
   - `node <skill>/scripts/discover-repo.mjs <repo-root>`
   - `node <skill>/scripts/discover-components.mjs <repo-root>`
   - `node <skill>/scripts/discover-theme.mjs <repo-root>`
4. Find the route, page, or component closest to the requested target.
5. Identify styling system:
   - Tailwind
   - CSS modules
   - global CSS
   - CSS-in-JS
   - MUI
   - Chakra
   - custom design system
6. Identify reusable UI assets:
   - layout shells
   - typography primitives
   - buttons
   - cards
   - inputs
   - navigation
   - tables/lists
   - icons
7. If a screenshot is provided, read `references/screenshot-analysis.md` and extract the visual target.
8. Read `references/component-reuse.md` before deciding to create new UI.
9. Read `references/styling-systems.md` before choosing styling implementation.

## Output

Create an implementation brief with `templates/implementation-brief.md`. The brief should contain evidence, not speculation.

