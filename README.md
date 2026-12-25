# Meeting Action Extractor

## Problem statement

Meeting notes often contain commitments that are difficult to review quickly.
Meeting Action Extractor provides a beginner-friendly dashboard that converts
simple meeting sentences into structured task, owner, and deadline information.

## Features

- Responsive productivity-dashboard interface
- Meeting-notes textarea with character count
- Extract, Load Example, and Clear actions
- Local rule-based task, owner, and deadline extraction
- Extracted task cards with owner and deadline badges
- Dashboard statistics for total tasks, unique owners, and tasks with deadlines
- Formatted JSON output and Copy JSON action
- Empty, no-result, and missing-value handling
- `null` for stated values that cannot be found
- No API keys or external AI or data services

Extraction uses predefined local text rules in the browser. GitHub Copilot
assisted development of the project, including implementation, redesign,
documentation, and verification support.

## Technology stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- ESLint

## Setup commands

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. If port 3000 is occupied, use the URL printed
by Next.js.

Lint and production build:

```bash
npm run lint
npm run build
npm start
```

## Example input

```text
Anu will prepare the presentation by Friday.
Ravi will review the report by Monday.
The team will send the revised agenda.
```

## Example output

```json
[
  {
    "task": "prepare the presentation",
    "owner": "Anu",
    "deadline": "Friday"
  },
  {
    "task": "review the report",
    "owner": "Ravi",
    "deadline": "Monday"
  },
  {
    "task": "send the revised agenda",
    "owner": "The team",
    "deadline": null
  }
]
```

## Limitations

- Extraction is pattern-based rather than semantic or AI-based.
- It is strongest with sentences using `will` and with a small set of supported
  imperative action words.
- It may miss complex, ambiguous, or unsupported phrasing.
- It treats text following `by` as the deadline.
- It does not infer or add owners, tasks, or deadlines that are not stated.
- Browser interaction tests may require manual execution.
