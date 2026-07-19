# Verify

Verify that the implementation works in the target repository and matches the intended UI as closely as practical.

## Steps

1. Run available static checks:
   - typecheck
   - lint
   - unit tests
   - build
2. Start the app when the repo supports it and the task benefits from browser review.
3. Inspect the implemented UI at the relevant route or component state.
4. Compare against the screenshot or request using `references/visual-fidelity.md`.
5. Review accessibility with `references/accessibility-review.md`.
6. Record verification results with `templates/review-report.md`.

## Fallback

If a verification step cannot run, read `references/failure-modes.md`, record the blocker, and perform the next-best check.

