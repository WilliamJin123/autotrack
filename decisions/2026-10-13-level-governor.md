---
title: "Quality levels (`full`, `normal`, `lean`) picked every 2 s from power, load and own CPU"
status: current
date: 2026-10-13
area: Runtime
replaces: []
replaced_by: []
covers: [src/level.ts]
verified: 6046828
sources: [designs/2026-10-13-autotrack.md]
---
## Problem

A laptop on battery or a busy machine must keep recording without slowing the person.

## Options

- Fixed rates: either too costly on a busy machine or too thin on a calm one.
- Levels, recorded per act. (picked)

## Choice

Inputs: own CPU over 60 s, power, system busy. Each change writes `{kind:"level", why}`. 10-14: a 10 s burst rule (one level down; past twice the budget drops crops). A video guard drops idle frames to 1 per 10 s. 10-16: the helper memory cap rides the same 2 s usage read. Budget: under 3% of a core, under 200 MB RSS.

## When to switch

Not recorded.
