---
title: "Recorder: Node + `uiohook-napi`, with its own portable Node"
status: current
date: 2026-10-13
area: Runtime
replaces: []
replaced_by: []
covers: [src/hook.ts, src/events.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Global mouse and key input on Mac, Windows and Linux, with autobrowse's redaction rules.

## Options

- Rust: a second language and its own redaction rules.
- Node + `uiohook-napi`: prebuilds for darwin-arm64, darwin-x64, win32-x64, linux-x64. (picked)

## Choice

The bundle carries its own Node, so a laptop installs nothing. Raw events fold into acts: moves ≤ 20 Hz, down/up into click or drag, keys into text runs and hotkeys, wheel ticks per 250 ms.

## When to switch

Not recorded.
