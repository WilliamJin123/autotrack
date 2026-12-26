import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { costOf, main } from "./cli.ts";
import { serve } from "./control.ts";
import type { Status } from "./recorder.ts";

const status = (o: Partial<Status>): Status =>
  ({ level: "full", why: "on AC", cpuUs: 0, rssMb: 80, inputs: 0, helpers: {}, ...o }) as Status;

describe("doctor's cost", () => {
  it("CPU per part over the window, peak RSS of all the statuses read, inputs in the window", () => {
    const a = status({ cpuUs: 0, inputs: 10, helpers: { probe: { cpuMs: 100, rssMb: 20 } } });
    const mid = status({ rssMb: 120, helpers: { probe: { cpuMs: 150, rssMb: 40 } } });
    const b = status({
      cpuUs: 200_000,
      inputs: 110,
      helpers: { probe: { cpuMs: 300, rssMb: 25 } },
    });
    const c = costOf(a, b, 10_000, "test", [mid, b]);
    expect(c.parts.recorder?.cpuPct).toBeCloseTo(2);
    expect(c.parts.probe?.cpuPct).toBeCloseTo(2);
    expect(c.cpuPct).toBeCloseTo(4);
    expect(c.rssMb).toBe(105);
    expect(c.peakRssMb).toBe(160);
    expect(c.inputs).toBe(100);
  });
});

describe("command line", () => {
  const dirs: string[] = [];
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
  });
  const setup = () => {
    const data = mkdtempSync(join(tmpdir(), "track-cli-"));
    dirs.push(data);
    vi.stubEnv("AUTOTRACK_DIR", data);
    const out: string[] = [];
    vi.spyOn(console, "log").mockImplementation((m) => void out.push(String(m)));
    vi.spyOn(console, "error").mockImplementation((m) => void out.push(String(m)));
    return { data, out };
  };

  // Only commands that are harmless if the check is missing: never uninstall here.
  it("an unknown option stops the command; --help prints the usage", async () => {
    const { out } = setup();
    expect(await main(["ship", "--forse"])).toBe(2);
    expect(out.join("\n")).toMatch(/--forse/);
    out.length = 0;
    expect(await main(["status", "--help"])).toBe(0);
    expect(out.join("\n")).toMatch(/^usage:/);
    expect(await main(["help"])).toBe(0);
  });

  it("update waits for a running recorder that is slow to answer", async () => {
    const { data, out } = setup();
    // An install that can update, with another live process holding the recorder's lock.
    const version = join(data, "versions", "1.0.0");
    mkdirSync(version, { recursive: true });
    symlinkSync(version, join(data, "app"), "junction");
    writeFileSync(join(data, "track.pid"), String(process.ppid));
    const server = await serve(data, async () => {
      await new Promise((r) => setTimeout(r, 3500)); // a download takes longer than a status ask
      return { update: { state: "staged", latest: "1.0.1" } };
    });
    try {
      expect(await main(["update"])).toBe(0);
      expect(out.join("\n")).toMatch(/1\.0\.1/);
    } finally {
      server.close();
    }
  }, 15_000);
});
