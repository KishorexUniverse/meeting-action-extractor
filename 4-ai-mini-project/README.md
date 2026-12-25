# Meeting Action Extractor

## Problem
Meeting commitments can be difficult to track. This app turns simple notes into task, owner and deadline fields in JSON.

## Implementation
The app lives in the repository root. See [page](../app/page.tsx) and [extraction logic](../lib/extractActionItems.ts).

## Workflow and evidence
See [workflow](workflow.md), [test results](test-results.md) and [improvement](improvement.md).

## Example
Input: Anu will prepare the presentation by Friday.

Expected output
```json
[{"task":"prepare the presentation","owner":"Anu","deadline":"Friday"}]
```

## Limitations
The app uses local text rules and can miss complex wording. Copilot assisted development. Manual test results still need personal verification.
