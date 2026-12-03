# autotrack architecture

A background recorder for Mac, Windows and Linux: every input, the app and element under it, and the screen before and after. It ships 5-minute segments to a private S3 bucket as training data for computer-use agents.

- **Recorder:** one Node process from login (bundled Node, `uiohook-napi`).
- **Helpers:** one native process per OS for probe, frames and OCR.
- **Extension:** web acts over native messaging.
- **Consumer:** autobrowse `autotrack import | label`, and the wren lake.

Each card in `decisions/` is one hard-to-change choice (an ADR). This page is the Q&A index; each answer links the current card.

<!-- sets: architecture-record-questions -->

## Runtime

- **AQ-1 Topology** One recorder process per machine, its helpers as children, a browser extension through a native host, S3 as the sink [recorder](decisions/2026-10-13-node-uiohook.md), [helpers](decisions/2026-10-13-native-helper-per-os.md), [extension](decisions/2026-10-13-extension-native-messaging.md).
- **AQ-2 Ownership and dependencies** Owns the session format; imports nothing from autobrowse [own repo](decisions/2026-10-13-own-repo-session-format.md). Runtime deps: `uiohook-napi` and `koffi`.
- **AQ-3 Invariants** No secret reaches disk [privacy](decisions/2026-10-13-privacy-at-capture.md). The machine never calls a model [capture](decisions/2026-10-13-capture-now-derive-offline.md). Under 3% of a core and 200 MB [levels](decisions/2026-10-13-level-governor.md).
- **AQ-4 Durable execution** A segment commits with a `.done` marker file, written last; a crash leaves an open segment that the next start closes [own repo](decisions/2026-10-13-own-repo-session-format.md).
- **AQ-5 Queues and claims** N/A: closed segments on disk are a store-and-forward spool, shipped every 5 minutes [files.bin](decisions/2026-10-25-one-files-bin-per-segment.md).
- **AQ-6 Ordering and mutual exclusion** N/A: one recorder per machine.
- **AQ-7 Leases and dead-worker recovery** A helper over 300 MB is restarted; a bad update rolls back on the fourth boot ([how](how-it-works/self-update-rollback.md)) [helpers](decisions/2026-10-13-native-helper-per-os.md), [update](decisions/2026-10-14-signed-self-update.md).
- **AQ-8 Dead letters** N/A: a failed put stays on disk and is resent; past `maxLocalGb` drop-oldest eviction takes frames, never events [files.bin](decisions/2026-10-25-one-files-bin-per-segment.md).
- **AQ-9 Idempotent retries** A failed put resends the whole segment to the same keys [files.bin](decisions/2026-10-25-one-files-bin-per-segment.md).

## Data

- **AQ-10 Store of record** S3, `<device>/<session>/<segment>/`: `events.jsonl.gz`, `files.bin` + `files.json`; Glacier IR after 30 days [upload](decisions/2026-10-13-write-only-iam-per-device.md), [files.bin](decisions/2026-10-25-one-files-bin-per-segment.md). Frames ≤ 1280 px [frames](decisions/2026-10-13-frames-around-acts.md).
- **AQ-11 Tenant isolation** A prefix per device, writable only by that device's IAM user [upload](decisions/2026-10-13-write-only-iam-per-device.md).
- **AQ-12 Format changes** `session.json` `v`; autobrowse reads old per-file keys and new `files.bin` [own repo](decisions/2026-10-13-own-repo-session-format.md), [files.bin](decisions/2026-10-25-one-files-bin-per-segment.md).
- **AQ-20 Partitioning** S3 keys by device, session, then segment; one IAM user per device prefix [upload](decisions/2026-10-13-write-only-iam-per-device.md), [files.bin](decisions/2026-10-25-one-files-bin-per-segment.md).

## Outside

- **AQ-13 Outside services** S3 only, signed by an in-house SigV4 (no AWS SDK) [upload](decisions/2026-10-13-write-only-iam-per-device.md). GitHub Releases for updates [update](decisions/2026-10-14-signed-self-update.md).
- **AQ-14 Caps** CPU and memory by quality level [levels](decisions/2026-10-13-level-governor.md). Uploads hold on a metered network [metered](decisions/2026-10-27-hold-uploads-metered.md). `maxLocalGb` (5) on disk.
- **AQ-15 Secrets** A write-only key per device in `config.json`, from the install code [upload](decisions/2026-10-13-write-only-iam-per-device.md). The update signing key lives in CI; the public key is in `src/update.ts` [update](decisions/2026-10-14-signed-self-update.md).
- **AQ-16 Human approval** OS permission prompts at install (Mac: Accessibility, Input Monitoring, Screen Recording) [installers](decisions/2026-10-13-installers-wrap-scripts.md). The person pauses with a hotkey [privacy](decisions/2026-10-13-privacy-at-capture.md).

## Run and change

- **AQ-17 Release** A GitHub Release: per-OS bundles, installers, `SHA256SUMS`, signed `release.json` [installers](decisions/2026-10-13-installers-wrap-scripts.md), [update](decisions/2026-10-14-signed-self-update.md). Devices update themselves.
- **AQ-18 Settings** `config.json` in the data dir (`excludeApps`, `excludeTitles`, `update`, `maxLocalGb`); `AUTOTRACK_*` env for tests [installers](decisions/2026-10-13-installers-wrap-scripts.md).
- **AQ-19 Observability** `heartbeat.json` per device; `autotrack status` and `doctor`; level and restart events in the session [heartbeat](decisions/2026-10-14-heartbeat-object.md), [levels](decisions/2026-10-13-level-governor.md). Linux on Wayland: `doctor` warns [wayland](decisions/2026-10-13-wayland-degraded.md).

## How it works

The mechanisms the cards name, explained step by step.

<!-- notes: made by record.mjs --write; do not edit -->

- [Self-update: a signed manifest, an atomic swap of the `app` link, boot-count rollback](how-it-works/self-update-rollback.md): The recorder fetches a signed `release.json`, unpacks the new bundle beside the old one, selftests it, swaps `app` to it in one rename, and exits 75. The launcher restarts it. If the new version fails 3 starts, the fourth boot points `app` back and marks the version bad.

<!-- /notes -->

## Timeline

<!-- timeline: made by record.mjs --write; do not edit -->

Every choice as problem → card: [TIMELINE.md](TIMELINE.md).

### Outside

- 2026-10-13 [S3: one object per frame, tree and OCR file](decisions/2026-10-13-per-file-objects.md) → 2026-10-25 [S3: one `files.bin` per segment with a JSON index of byte ranges](decisions/2026-10-25-one-files-bin-per-segment.md) (current)

### Runtime

- 2026-10-13 [Native helper per OS on one JSON-lines protocol: Swift, C#, Rust](decisions/2026-10-13-native-helper-per-os.md) (current) → 2026-10-13 [Frames captured, downscaled and encoded in Node](decisions/2026-10-13-node-captures-frames.md)

<!-- /timeline -->
