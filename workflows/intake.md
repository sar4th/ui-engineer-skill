# Intake

Clarify the task enough to avoid implementing the wrong UI. Do not ask questions when the answer can be discovered from the repository or inferred safely.

## Steps

1. Classify the request:
   - New screen or route
   - Existing screen modification
   - New reusable component
   - Visual refinement
   - Bug fix in a UI flow
2. Identify the target surface:
   - Route, page, component, story, modal, panel, or unknown
3. Identify available evidence:
   - Screenshot or mockup
   - User description
   - Existing route or component
   - Brand or client theme
4. Identify constraints:
   - Required framework, styling system, component library, viewport, data state, or accessibility requirement
5. Decide whether to proceed:
   - Proceed when the target can be discovered or a reasonable assumption is low-risk.
   - Ask one concise question only when implementation would otherwise touch the wrong product surface.

## Output

Keep a short intake note for yourself:

```text
Task type:
Target surface:
Evidence:
Constraints:
Open risk:
```

