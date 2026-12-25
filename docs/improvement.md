# Improvement: Sentence Splitting

## Original issue

The extraction utility previously used the following boundary expression:

```text
/[.!?]\s+|\n+/
```

This pattern did not have an explicit end-of-input alternative and did not
group repeated punctuation characters. The project improvement request
identified sentence-boundary handling as an area to make more consistent;
this source review alone does not establish a specific user-visible failure.

## Change

Sentence splitting was changed to:

```text
/[.!?]+(?:\s+|$)|\n+/
```

The change explicitly treats one or more punctuation characters followed by
whitespace or the end of input as a sentence boundary, while retaining newline
splitting. Existing extraction patterns and task, owner, and deadline rules
were not changed.

## Evidence and retest

- The change is present in `lib/extractActionItems.ts`.
- `npm run lint` passed after the change.
- `npm run build` passed after the change, including Next.js compilation and
  TypeScript validation.
- Browser-level sentence-splitting behavior was not recorded interactively,
  so examples are not represented as passed manual tests.

Only these build/lint results and the source change are claimed. Manual retest
of affected inputs should be recorded separately in `docs/test-results.md`
before claiming a browser-behavior pass.
