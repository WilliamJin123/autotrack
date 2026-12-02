---
title: "A native helper per OS on one JSON-lines protocol: Swift on Mac, one C# exe on Windows, static Rust on Linux"
status: current
date: 2026-10-13
area: Runtime
replaces: [2026-10-13-node-captures-frames]
replaced_by: []
covers: [src/helper.ts, helpers/mac/probe.swift, helpers/win/helper.cs]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Probe (app, window, element, secure field, trees) and frame capture need OS APIs at low CPU and memory.

## Options

- Frames in Node: ~110 ms CPU a frame (was picked).
- Windows: PowerShell helpers: ~105 MB a process; C# compiled on each start.
- Linux: C: links libatspi, glib, libjpeg, whose sonames differ by distro.
- Linux: Go: GC runtime, slower stdlib JPEG.
- Native helpers: `--probe`, `--shots`, `--ocr`, one protocol. (picked)

## Choice

Mac: Swift; ScreenCaptureKit first (~2.5 ms CPU, ~55 MB; CG ~40 ms, the fallback on macOS 12–13). Windows: one exe built by the csc in .NET Framework 4.8 (on every Windows 10 and 11), UIA reads, WinEvent hooks mark the cache stale. Linux: one static musl binary (zbus, x11rb, jpeg-encoder), a few MB. The helper keeps a ring of grabs and writes JPEG with the OS encoder; Node holds slot numbers and hashes. A helper over 300 MB (`HELPER_CAP_MB`) is restarted.

## When to switch

Not recorded.
