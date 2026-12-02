---
title: "Capture only what dies with the moment; derive and label offline in autobrowse"
status: current
date: 2026-10-13
area: Data
replaces: []
replaced_by: []
covers: [src/recorder.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Rich RL signal (intent, outcome, quality) without slowing the person's machine.

## Options

Not recorded.

## Choice

The machine keeps native pixels, the live tree, the cursor path, timing and act outcomes (`out`: screen, focus, dialog, window). It never calls a model. Tree diffs, quality scores, normalized actions and labels run offline in autobrowse, where reruns over old data are free. Exception: OCR runs on the machine in idle time (free OS engines, no full-resolution upload). Trees on change, not per act (5–50 KB each).

## When to switch

Not recorded.
