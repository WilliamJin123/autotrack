---
title: "Privacy at capture: no keys in password fields, names never carry values, excluded apps record nothing"
status: current
date: 2026-10-13
area: Data
replaces: []
replaced_by: []
covers: [src/privacy.ts, src/probe.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

The recorder runs on other people's machines; secrets must never reach disk or S3.

## Options

Not recorded.

## Choice

The probe answers `secure` for the focused element (AX secure subrole or secure input on Mac; UIA `IsPassword` or `ES_PASSWORD` on Windows). Typing there writes an empty redacted text run; keys wait (not written) while the probe takes over 50 ms. Element names that hold the value are dropped. Secret-shaped text is redacted. Password managers and banking windows record nothing, frames included. Locked screen and the hotkey pause.

## When to switch

Not recorded.
