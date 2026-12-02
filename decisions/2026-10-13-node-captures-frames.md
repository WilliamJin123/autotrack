---
title: "Frames captured, downscaled and encoded in Node"
status: replaced
date: 2026-10-13
area: Runtime
replaces: []
replaced_by: [2026-10-13-native-helper-per-os]
covers: [src/capture.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Frames for every act at under 3% of a core.

## Options

Not recorded.

## Choice

Node grabbed, copied, downscaled and JPEG-encoded each frame.

## When to switch

Replaced 10-13 after the first build: ~110 ms CPU a frame, 20–27% of a core while active, 220–360 MB RSS.
