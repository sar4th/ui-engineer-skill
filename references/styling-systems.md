# Styling Systems

Match the repository's styling system. Do not introduce a new styling approach.

## Tailwind

Use existing utility patterns and token names. Prefer theme scale values over arbitrary values. Use arbitrary values only when the screenshot requires precision and no token exists.

## CSS Modules

Keep styles near the component. Reuse existing class naming patterns. Avoid global selectors unless the repository already uses them for the target surface.

## Global CSS

Use existing variables and utility classes. Avoid adding broad selectors that can affect unrelated screens.

## MUI

Prefer existing theme values, `sx` patterns, and local component wrappers. Check for theme overrides before changing component styles.

## Chakra

Prefer design tokens, style props, and existing wrapper components. Check theme extension files before hardcoding values.

## CSS-in-JS

Follow local patterns for styled components, Emotion, variants, and theme access.

## Rule

If the repo has tokens for color, spacing, radius, shadow, or typography, use them before raw values.

