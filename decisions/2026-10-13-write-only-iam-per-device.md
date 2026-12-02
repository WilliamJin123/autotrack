---
title: "Upload: a write-only IAM user per device, to its own S3 prefix"
status: current
date: 2026-10-13
area: Outside
replaces: []
replaced_by: []
covers: [src/ship.ts, src/sigv4.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

Each laptop uploads without a service to run, and a lost laptop must leak nothing.

## Options

- A presign service: one more service to run.
- A write-only IAM user per device. (picked)

## Choice

`autobrowse autotrack enroll <device>` makes `track-<device>` with only `s3:PutObject` on `<bucket>/<device>/*` and prints the install code. A leaked key writes junk to one prefix and reads nothing. Requests are signed in-house (`sigv4.ts`), no AWS SDK. Bucket: private, Glacier IR after 30 days.

## When to switch

Not recorded.
