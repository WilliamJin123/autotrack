---
title: "Browser signal: an extension over native messaging"
status: current
date: 2026-10-13
area: Data
replaces: []
replaced_by: []
covers: [extension/manifest.json]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Web acts (navigations, searches, copy, errors, page outlines) need the browser's view.

## Options

- A localhost port: any page could reach it.
- Silent install: Chrome 137+ ignores `--load-extension`; policy force-install needs a managed machine on Windows.
- Native messaging; the Web Store as the install path. (picked)

## Choice

Not on the Web Store yet: the installer unpacks it and opens the extensions page; the person loads it unpacked. A fixed manifest `key` pins the id, and the host manifest admits only `EXTENSION_IDS`. The extension sends `web` acts to the recorder's native host. Join with OS acts happens offline, so the recorder stays a plain writer and join rules can rerun.

## When to switch

Not recorded.
