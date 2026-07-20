# Screenshot Analysis

A screenshot is **implementation evidence**, not implementation instructions.

Your job is to reverse engineer the design before writing code.

Never start implementing immediately after seeing a screenshot.

Always build an internal understanding of the UI first.

---

# Objective

Given one or more screenshots:

1. Reverse engineer the visual design.
2. Understand the layout.
3. Estimate measurements.
4. Identify reusable components.
5. Compare with the repository.
6. Produce an implementation plan.
7. Only then begin coding.

Repository truth always overrides screenshot inference.

---

# Reverse Engineering Process

Analyze the screenshot in the following order.

## 1. Overall Layout

Identify the high-level page structure.

Determine:

- Viewport type (desktop/tablet/mobile)
- Likely responsive breakpoint
- Primary layout pattern
- Grid structure
- Number of major regions
- Container relationships

Example:

- Sidebar
- Header
- Content
- Footer
- Modal
- Drawer

Never jump into small details before understanding the overall layout.

---

## 2. Component Hierarchy

Break the UI into reusable components.

Example:

Sidebar

- Header
- Navigation Section
- Navigation Item
- Divider
- Links Section
- Footer

Dashboard

- Header
- Filters
- KPI Cards
- Charts
- Tables
- Sidebar

Always think in reusable React components.

---

## 3. Layout Measurements

Estimate measurements using an 8px spacing system.

Estimate:

- Width
- Height
- Padding
- Margin
- Gap
- Border Radius
- Elevation
- Divider spacing

Example:

Sidebar

Expanded Width ≈ 280px

Collapsed Width ≈ 92px

Outer Padding ≈ 24px

Navigation Item Height ≈ 56px

Icon Container ≈ 48px

Gap ≈ 16px

Do NOT write "unknown".

Estimate using common design systems.

---

## 4. Typography

Estimate:

- Font size
- Font weight
- Line height
- Letter spacing
- Text hierarchy

Identify:

- Page titles
- Section titles
- Labels
- Navigation text
- Helper text
- Captions

Prefer repository typography tokens over screenshot inference.

---

## 5. Spacing System

Look for spacing consistency.

Determine whether the design follows:

- 4px
- 8px
- 12px
- 16px

Estimate all spacing from the detected rhythm.

Maintain consistency across the implementation.

---

## 6. Visual Style

Identify:

- Surface colors
- Background colors
- Accent colors
- Borders
- Shadows
- Border radius
- Hover styles
- Active styles
- Disabled styles
- Selected states

Describe visual roles instead of only colors.

Example:

Primary Surface

Secondary Surface

Accent Surface

Muted Border

Active Background

---

## 7. Icons

Determine:

- Icon family
- Icon size
- Stroke thickness
- Filled vs outlined
- Alignment
- Container size

Icons should visually match surrounding components.

---

## 8. Repeated Patterns

Identify repeated UI structures.

Examples:

Navigation Items

Cards

Buttons

Tables

Inputs

Dialogs

These usually map to reusable components.

---

## 9. Visual States

Identify every visible state.

Examples:

Active

Hover

Selected

Disabled

Expanded

Collapsed

Loading

Empty

Focused

Do not invent states that are not visible.

---

## 10. Repository Mapping

Before creating anything new:

Search for:

- Similar pages
- Similar layouts
- Similar components
- Existing primitives
- Theme tokens
- Existing spacing utilities
- Typography system

Reuse existing code whenever possible.

Creating new UI should be the last option.

---

# Implementation Priorities

Always implement in this order.

1. Overall layout

2. Major containers

3. Component hierarchy

4. Typography

5. Spacing

6. Colors

7. States

8. Icons

9. Visual polish

Do not start with tiny details.

---

# Reverse Engineering Report

Before implementation, internally produce a report containing:

## Layout

- Structure
- Regions
- Grid

## Components

- Hierarchy
- Repeated patterns

## Measurements

- Width
- Height
- Padding
- Gap
- Radius

## Typography

- Sizes
- Weights
- Hierarchy

## Visual Style

- Colors
- Borders
- Shadows
- States

## Repository Mapping

- Existing components
- Existing tokens
- Existing layouts

## Assumptions

Clearly identify estimated values.

---

# Visual Fidelity

The objective is **not** to create a visually pleasing UI.

The objective is to reproduce the reference design as closely as practical while respecting the repository's existing design system.

Prioritize:

1. Layout
2. Proportions
3. Spacing
4. Typography
5. Component reuse
6. Visual polish

Never intentionally redesign the interface.

---

# Avoid

Never:

- Guess interactions that are not visible.
- Invent new design patterns.
- Ignore existing repository components.
- Replace reusable components with custom implementations.
- Optimize aesthetics over fidelity.
- Change proportions because they "look better."

When uncertain, make a reasonable estimate using common UI conventions and document the assumption rather than inventing a new design.
