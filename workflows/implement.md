# Implement

Implement the planned UI with the smallest coherent diff.

## Steps

1. Follow repository instructions and local code style.
2. Reuse existing components and tokens where they fit.
3. Keep component APIs consistent with nearby code.
4. Use TypeScript types already established in the project.
5. Keep layout responsive unless the user explicitly targets one viewport.
6. Preserve accessibility:
   - semantic elements
   - labels
   - keyboard behavior
   - visible focus states
   - reasonable contrast
7. Avoid unrelated refactors.
8. Do not introduce dependencies without user approval.

## Before Editing

If implementation requires changing shared design-system primitives, verify the blast radius. Prefer local composition over shared primitive changes unless the request is explicitly system-wide.

