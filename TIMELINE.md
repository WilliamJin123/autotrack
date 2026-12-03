# autotrack timeline

<!-- timeline: made by record.mjs --write; do not edit -->

Each choice as problem → card, oldest first, by area. Indented: a later card that replaces or extends the one above. The why and the options are in each card; the front page is [ARCHITECTURE.md](ARCHITECTURE.md).

## Data

- **2026-10-13** Rich RL signal (intent, outcome, quality) without slowing the person's machine.
  → [Capture-then-derive: record only the moment; label offline in autobrowse](decisions/2026-10-13-capture-now-derive-offline.md)
- **2026-10-13** Web acts (navigations, searches, copy, errors, page outlines) need the browser's view.
  → [Browser signal: an extension over native messaging](decisions/2026-10-13-extension-native-messaging.md)
- **2026-10-13** RL needs the screen at each act; a day of capture must stay small and cheap.
  → [Screen: JPEG frames before and after each act, not continuous video](decisions/2026-10-13-frames-around-acts.md)
- **2026-10-13** The recorder runs on other people's machines; secrets must never reach disk or S3.
  → [Privacy at capture: no password keys, no values, excluded apps unrecorded](decisions/2026-10-13-privacy-at-capture.md)

## Outside

- **2026-10-13** Ship closed segments to S3.
  → [S3: one object per frame, tree and OCR file](decisions/2026-10-13-per-file-objects.md) (replaced)
  - **2026-10-25** replaces: Per-file puts drove the S3 bill.
    → [S3: one `files.bin` per segment with a JSON index of byte ranges](decisions/2026-10-25-one-files-bin-per-segment.md)
- **2026-10-13** Each laptop uploads without a service to run, and a lost laptop must leak nothing.
  → [Upload: a write-only IAM user per device, to its own S3 prefix](decisions/2026-10-13-write-only-iam-per-device.md)
- **2026-10-27** On a phone hotspot the recorder sent ~1 MB/s.
  → [Uploads hold on a metered network; recording goes on](decisions/2026-10-27-hold-uploads-metered.md)

## Run

- **2026-10-13** A clean installer per OS, with one source of truth for install.
  → [Installers wrap the scripts: dmg, Inno Setup, self-extracting `.run`](decisions/2026-10-13-installers-wrap-scripts.md)
- **2026-10-14** A dead device must show up without asking anyone.
  → [Heartbeat object: each device puts `heartbeat.json`; alert after 24 h](decisions/2026-10-14-heartbeat-object.md)
- **2026-10-14** Devices update themselves and roll back a bad build with no one at the machine.
  → [Self-update: Ed25519-signed release manifest, versioned folders, selftest, rollback on the fourth boot](decisions/2026-10-14-signed-self-update.md)

## Runtime

- **2026-10-13** A laptop on battery or a busy machine must keep recording without slowing the person.
  → [Quality governor: picks `full`, `normal` or `lean` every 2 s](decisions/2026-10-13-level-governor.md)
- **2026-10-13** Frames for every act at under 3% of a core.
  → [Frames captured, downscaled and encoded in Node](decisions/2026-10-13-node-captures-frames.md) (replaced)
  - **2026-10-13** replaces: Probe (app, window, element, secure field, trees) and frame capture need OS APIs at low CPU and memory.
    → [Native helper per OS on one JSON-lines protocol: Swift, C#, Rust](decisions/2026-10-13-native-helper-per-os.md)
- **2026-10-13** Global mouse and key input on Mac, Windows and Linux, with autobrowse's redaction rules.
  → [Recorder: Node + `uiohook-napi`, with its own portable Node](decisions/2026-10-13-node-uiohook.md)
- **2026-10-13** The recorder runs on laptops that never run autobrowse and must not carry its heavy deps.
  → [Own repo: the on-disk session format is the only contract](decisions/2026-10-13-own-repo-session-format.md)
- **2026-10-13** Wayland has no passive global input by design.
  → [Linux: X11 first-class; Wayland runs degraded and `doctor` says so](decisions/2026-10-13-wayland-degraded.md)

<!-- /timeline -->
