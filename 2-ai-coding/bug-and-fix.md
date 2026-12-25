# AI coding: sentence splitting

## AI-assisted code
Copilot helped develop lib/extractActionItems.ts in the Meeting Action Extractor.

## Issue investigated
The original sentence boundary pattern did not explicitly handle repeated punctuation and end of input. I requested a review of interaction and sentence splitting. The source review identified a boundary consistency concern. A specific browser failure was not reproduced.

## Fix
The pattern changed from `/[.!?]\s+|\n+/` to `/[.!?]+(?:\s+|$)|\n+/`.

## Verification
The project report records successful lint and production build after the change. Browser behavior was later reported working, but a focused retest of repeated punctuation remains pending. Try `Anu will send the email!! Ravi will review the report.` and record the actual result in the mini-project test log.

