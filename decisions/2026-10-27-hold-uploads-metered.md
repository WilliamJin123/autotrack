---
title: "Uploads hold on a metered network; recording goes on"
status: current
date: 2026-10-27
area: Outside
replaces: []
replaced_by: []
covers: [src/metered.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

On a phone hotspot the recorder sent ~1 MB/s.

## Options

Not recorded.

## Choice

Mac: ask `~/.config/metered/metered.sh status`, the rule autobrowse's desk uses, repeated in one line (no autobrowse dependency). Windows: WinRT NetworkCostType each pass. Fail open: no script or a failed check means no hold. The heartbeat and the `maxLocalGb` cap keep running; `autotrack ship` forces. A hold clears the backoff, so the first pass on wifi ships all.

## When to switch

Not recorded.
