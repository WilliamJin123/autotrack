---
title: "Own repo; the session format on disk is the only contract with autobrowse"
status: current
date: 2026-10-13
area: Runtime
replaces: []
replaced_by: []
covers: [src/journal.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

The recorder runs on laptops that never run autobrowse and must not carry its heavy deps.

## Options

Not recorded.

## Choice

autotrack imports nothing from autobrowse. The contract is the session dir: `session.json`, 5-minute segments of `events.jsonl` plus frames and trees, `.done` written last. autobrowse keeps a hand-synced copy of the types and reads sessions with `autotrack import`.

## When to switch

Not recorded.
