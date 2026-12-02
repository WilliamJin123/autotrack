---
title: "Self-update: a signed manifest, an atomic swap of the `app` link, boot-count rollback"
covers: [src/update.ts]
verified: 6046828
---
## In one line

The recorder fetches a signed `release.json`, unpacks the new bundle beside the old one, selftests it, swaps `app` to it in one rename, and exits 75. The launcher restarts it. If the new version fails 3 starts, the fourth boot points `app` back and marks the version bad.

## The pattern

A/B (blue-green) install with an atomic symlink swap and a boot counter, as in OS updaters (Chrome OS, Android A/B). The manifest is signed (Ed25519) and pins each asset's SHA-256, as in TUF-style release trust.

## How it works here

1. **Check.** 2–10 min after start, then every 30 min ±5. Source: `releases/latest/download/` (skips prereleases).
2. **Verify.** `verifyRelease`: the Ed25519 signature over the manifest bytes with `PUBLIC_KEY`; refuse a version not newer, a version in `bad`, an asset whose SHA-256 differs.
3. **Stage.** Unpack into `versions/<v>.tmp`, rename to `versions/<v>`. Its own node runs `selftest` (native modules, helper version, config) within 60 s; a fail marks it bad.
4. **Apply.** After 2 min with no input (or 24 h): `pointApp`, write `update.json` `{pending, previous, boots: 0}`, close the segment, exit 75.
   - Windows: a new junction `app.next`, the old one renamed aside, `app.next` → `app`.
   - Linux: a symlink `app.next` renamed over `app` (atomic).
   - Mac: `app` stays a real folder; the old one is renamed into `versions/`, the new one into `app`. Node's path never changes, so the TCC grants (keyed on path and signature) hold.
5. **Boot check.** Early in `start`: if `pending` is this version, count a boot. Boots 1–3 run; on the 4th, `pointApp(previous)`, add the version to `bad`, exit 75 (`MAX_BOOTS` = 3).
6. **Good.** After 10 min up (`GOOD_AFTER_MS`), `pending` clears and versions other than current and previous are pruned.

## Edge cases

- **Files in use.** A running process keeps its files open in the old folder; prune skips a folder still in use.
- **No previous.** Rollback has nothing to go back to: the error says so and the version stays.
- **Unsupervised start** (XDG autostart): no restart on 75, so the recorder starts the new version detached, then exits.
- **Install scripts** check `SHA256SUMS` only: PowerShell 5.1 has no Ed25519.

## Used by

<!-- used-by: made by record.mjs --write; do not edit -->
- [Self-update: Ed25519-signed release manifest, versioned folders, selftest, rollback on the fourth boot](../decisions/2026-10-14-signed-self-update.md)
<!-- /used-by -->
