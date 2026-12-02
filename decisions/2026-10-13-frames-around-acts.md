---
title: "Screen: JPEG frames before and after each act, not continuous video"
status: current
date: 2026-10-13
area: Data
replaces: []
replaced_by: []
covers: [src/capture.ts, src/screen.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

RL needs the screen at each act; a day of capture must stay small and cheap.

## Options

- Continuous video: needs ffmpeg; most frames show nothing new.
- Frames around acts, plus idle frames on change. (picked)

## Choice

A ring buffer of recent grabs gives the before frame; the after frame comes on settle. Idle reading: one `frame` event per 2 s at most when the hash moves. JPEG 70, the act's display. 10-27: long side at most 1280 px (was 1920): frames were 98% of bytes; 1280 cuts 45% and keeps terminal text readable; 1000 px was refused.

## When to switch

Not recorded.
