# Development Workflow

## Workflow

1. Inspect the existing Next.js project structure, source files, and scripts.
2. Implement the application with the existing Next.js, React, TypeScript,
   and Tailwind setup.
3. Keep local extraction in a separate utility module.
4. Iteratively redesign the interface while preserving handlers and extraction
   behavior.
5. Run lint and production-build checks.
6. Update assignment documentation and clearly separate verified results from
   pending browser tests.

GitHub Copilot was used as a development assistant. Project decisions and final
changes should be reviewed against the repository and executed application.

## Actual prompts available in this project

The following user prompts are the development requests available from this
project session:

- “Build a complete mini-project in this existing Next.js project.” with the
  Meeting Action Extractor requirements and documentation requests.
- “The Meeting Action Extractor page loads, but the buttons may not work.”
  with checks for client state, textarea updates, example loading, extraction,
  results, clear behavior, and issue reporting.
- “Redesign my existing Meeting Action Extractor with a professional, modern
  SaaS dashboard interface.” with the first major visual redesign requirements.
- “Redesign the Meeting Action Extractor with a vibrant, professional modern
  SaaS interface.” with the purple, blue, teal, and coral palette, hero,
  statistics, and interaction requirements.
- “Prepare my Meeting Action Extractor for my individual AI mini-project
  assignment.” with the documentation and verification requests in this file.

## AI-assisted code files

- `app/page.tsx`: dashboard structure, interaction handlers, UI, statistics,
  and JSON display were developed or redesigned with AI assistance.
- `app/globals.css`: application background and hero styling updates were
  developed with AI assistance.
- `app/layout.tsx`: application metadata updates were AI-assisted.
- `lib/extractActionItems.ts`: extraction utility and later sentence-splitting
  improvement were developed with AI assistance.
- `README.md`, `docs/test-results.md`, `docs/workflow.md`, and
  `docs/improvement.md`: assignment documentation was prepared with AI
  assistance.

The extraction rules and application behavior should be validated by running
and manually testing the project rather than inferred from documentation alone.
