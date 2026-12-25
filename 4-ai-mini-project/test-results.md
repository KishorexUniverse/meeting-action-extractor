# Test Results

Manual browser tests should be performed in `npm run dev`. “Pending” means the
browser interaction has not been verified and must not be interpreted as a pass.

| Case | Input/action | Expected result | Actual result |
| --- | --- | --- | --- |
| Normal input | `Anu will prepare the presentation by Friday.` | One task: task `prepare the presentation`, owner `Anu`, deadline `Friday` | Pending — browser interaction not recorded |
| Missing deadline | `Mira will send the update.` | One task with owner `Mira` and deadline `null` | Pending — browser interaction not recorded |
| Multiple tasks | `Anu will prepare the presentation by Friday.\nRavi will review the report by Monday.` | Two task cards and two JSON array items | Pending — browser interaction not recorded |
| Unrelated text | `We discussed the agenda and agreed that the quarter was productive.` | No action items found; JSON remains `[]` | Pending — browser interaction not recorded |
| Empty input | Leave textarea blank and extract | Empty-input status shown; items remain empty | Pending — browser interaction not recorded |
| Load example | Click Load Example | Example text fills the textarea and character count updates | Pending — browser interaction not recorded |
| Clear | Enter/extract text, then Clear | Textarea and extracted state reset | Pending — browser interaction not recorded |
| Copy JSON | Extract then Copy JSON | Clipboard receives JSON or UI reports copy failure | Pending — browser interaction not recorded |

## Automated verification

- `npm run lint`: Passed on 2026-12-25. ESLint completed with no errors.
- `npm run build`: Passed on 2026-12-25. Next.js compiled successfully,
  completed TypeScript validation, and generated the `/` route.
