---
title: "S3: one `files.bin` per segment with a JSON index of byte ranges"
status: current
date: 2026-10-25
area: Outside
replaces: [2026-10-13-per-file-objects]
replaced_by: []
covers: [src/ship.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Per-file puts drove the S3 bill.

## Options

- One object per file (was picked): ~40k S3 puts a day, most of the S3 bill.
- tar: a library on both sides.
- `files.bin` + `files.json` index. (picked)

## Choice

4 puts a segment. A failed put resends the whole segment (≤ 5 minutes, cheap). autobrowse reads old per-file keys too. 11-25 (0.4.8): `files.bin` is spooled to disk one file at a time with a running SHA-256 and streamed with an explicit Content-Length; whole-segment Buffers had pushed the Mac recorder to 636 MB.

## When to switch

Not recorded.
