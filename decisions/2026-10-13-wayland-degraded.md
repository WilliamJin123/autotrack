---
title: "Linux: X11 first-class; Wayland runs degraded and `doctor` says so"
status: current
date: 2026-10-13
area: Runtime
replaces: []
replaced_by: []
covers: [src/linux.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Wayland has no passive global input by design.

## Options

- The ScreenCast portal over PipeWire: frames back, still no input, a consent prompt each session.
- Graceful degradation on Wayland; `doctor` names the X11 session. (picked)

## Choice

Input: uiohook's XRecord sees XWayland apps only; native Wayland keys never reach it, so nothing leaks. `doctor` WARNs on a Wayland session and names the Xorg session to pick.

## When to switch

Not recorded.
