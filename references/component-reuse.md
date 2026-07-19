# Component Reuse

Reuse existing UI code unless doing so creates more complexity than it removes.

## Prefer Reuse When

- A component already represents the same semantic role.
- The screenshot uses a pattern found elsewhere in the app.
- Existing props can express the required variant.
- The component carries accessibility, analytics, routing, or theme behavior.
- The component is part of a design-system or shared UI package.

## Create New UI When

- No existing component matches the semantic role.
- Reusing a component would require fragile prop hacks.
- The requested UI is a new composition of existing primitives.
- The component is local to a feature and not broadly reusable yet.

## Avoid

- Replacing design-system components with raw elements.
- Copying a component just to change spacing or text.
- Editing shared primitives for a single screen unless the design-system change is intentional.
- Introducing duplicate variants without checking existing prop names and stories.

## Decision Record

For nontrivial work, record:

```text
Reused:
Created:
Extended:
Reason:
```

