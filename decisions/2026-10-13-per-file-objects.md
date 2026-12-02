---
title: "S3: one object per frame, tree and OCR file"
status: replaced
date: 2026-10-13
area: Outside
replaces: []
replaced_by: [2026-10-25-one-files-bin-per-segment]
covers: [src/ship.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Ship closed segments to S3.

## Options

Not recorded.

## Choice

Each file in a segment was its own `PutObject`.

## When to switch

Replaced 10-25: ~300 puts a segment came to ~40k puts a day ($0.20 a day), most of the S3 bill; small files paid Glacier IR's 128 KB minimum.
