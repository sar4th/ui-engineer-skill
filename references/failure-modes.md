# Failure Modes

Use this guide when normal discovery or verification is blocked.

## App Cannot Install Or Run

Record the failing command and error. Continue with static inspection, type-aware edits when possible, and clear final caveats.

## Screenshot Is Incomplete

Implement only visible and requested behavior. Use existing app patterns for hidden states and state clearly what was inferred.

## Design Tokens Are Missing

Use nearby screen values and local CSS conventions. Avoid creating a full token system for one task.

## Existing Components Are Hard To Reuse

Prefer composing primitives locally. Do not rewrite shared components unless the user requested a design-system change.

## Ambiguous Target Route

Search for closest existing route. Ask one concise question only if multiple plausible targets would require different implementations.

## Verification Is Blocked

Run the next-best check:

```text
build -> typecheck -> lint -> targeted test -> static readthrough -> final caveat
```

