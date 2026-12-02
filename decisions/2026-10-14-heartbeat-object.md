---
title: "Fleet health: each device puts `heartbeat.json`; the desk posts after 24 h silence"
status: current
date: 2026-10-14
area: Run
replaces: []
replaced_by: []
covers: [src/heartbeat.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

A dead device must show up without asking anyone.

## Options

Not recorded.

## Choice

At start, before an update restart and every 15 min: version, level, paused, memory restarts, waiting bytes, last ship, update state. Same write-only key, outside any session. autobrowse `autotrack devices` reads them; the desk checks hourly and posts once to the ops Discord lane when a device is silent over 24 h, again when it returns.

## When to switch

Not recorded.
