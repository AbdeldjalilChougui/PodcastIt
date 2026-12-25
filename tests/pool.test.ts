import { describe, expect, it } from "vitest";
import { mapPool } from "../src/lib/pool";

const tick = () => new Promise((r) => setTimeout(r, 1));

describe("mapPool", () => {
  it("keeps the input order and the concurrency limit", async () => {
    let running = 0;
    let peak = 0;
    const out = await mapPool([5, 1, 4, 2, 3], 2, async (n) => {
      peak = Math.max(peak, ++running);
      for (let i = 0; i < n; i++) await tick();
      running--;
      return n * 10;
    });
    expect(out).toEqual([50, 10, 40, 20, 30]);
    expect(peak).toBe(2);
  });

  it("does not start more items after one fails", async () => {
    const started: number[] = [];
    await expect(
      mapPool([0, 1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
        started.push(n);
        await tick();
        if (n === 0) throw new Error("out of credits");
        await tick();
      }),
    ).rejects.toThrow("out of credits");
    for (let i = 0; i < 10; i++) await tick();
    expect(started).toEqual([0, 1, 2]);
  });
});
