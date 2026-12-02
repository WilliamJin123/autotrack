---
title: "Installers wrap the install scripts: a dmg with an app, Inno Setup, a self-extracting `.run`"
status: current
date: 2026-10-13
area: Run
replaces: []
replaced_by: []
covers: [install/install.sh, install/install.ps1, installer/windows/autotrack.iss]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

A clean installer per OS, with one source of truth for install.

## Options

- Mac `.pkg`: postinstall runs as root outside the login session.
- Windows MSIX: needs a signature to install at all.
- Linux AppImage or .deb: FUSE or root.
- Mac dmg + installer app, Windows Inno Setup (per user), Linux `.run`. (picked)

## Choice

Each installer runs the same `install.sh` / `install.ps1` in steps (`AUTOTRACK_STEP`: check, install, start, extension). Per user, no admin. The install code travels in the environment, never a command line. The one-liners stay; both paths update each other. A GitHub Release bundle, not npm: one download, no npm on the laptop.

## When to switch

Not recorded.
