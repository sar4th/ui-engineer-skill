# Plan

Create a small, reviewable implementation plan after discovery. Do not plan before knowing the target repository's conventions.

## Steps

1. State the implementation goal in one sentence.
2. List files likely to change.
3. For each file, explain the reason for the change.
4. Identify existing components, hooks, tokens, or utilities to reuse.
5. Identify any new component and justify why reuse is insufficient.
6. List verification commands or checks.
7. Call out risky assumptions before editing.

## Plan Quality Bar

A useful plan is file-specific, bounded, and testable. Avoid vague steps such as "make it look good" or "add styles."

Use `templates/implementation-plan.md` when the task is more than a trivial edit.

