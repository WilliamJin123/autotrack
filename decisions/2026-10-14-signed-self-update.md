---
title: "Self-update: Ed25519-signed release manifest, versioned folders, selftest, rollback on the fourth boot"
status: current
date: 2026-10-14
area: Run
replaces: []
replaced_by: []
covers: [src/update.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Devices update themselves and roll back a bad build with no one at the machine.

## Options

- Mac A: rename swap at a fixed path; node keeps OpenJS's signature. (picked, 10-27)
- Mac B: re-sign node with our Developer ID: a re-grant now, a p12 in CI.
- Mac C: a real `autotrack.app` bundle: the target once notarized; reworks install.

## Choice

How: [self-update](../how-it-works/self-update-rollback.md). `release.json` + Ed25519 signature; no downgrade, no bad version, SHA-256 per asset. Unpack into `versions/<v>`, `selftest` within 60 s, apply after 2 min idle (or 24 h), exit 75; the launcher restarts. Windows and Linux repoint `app` (junction, symlink). Mac renames into a fixed `app`, because TCC grants key on node's path and signature. Boot-counting watchdog: pending + 4 boots → rollback; 10 min up → good.

## When to switch

A notarized installer: Mac option C.
