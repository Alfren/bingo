import { describe, expect, it } from "vitest";
import { shuffle } from "./shuffle";

describe("shuffle", () => {
  it("returns `total` numbers starting at `min`", () => {
    const result = shuffle(10, 5);

    expect(result).toHaveLength(10);
    expect(Math.min(...result)).toBe(5);
    expect(Math.max(...result)).toBe(14);
  });

  it("returns every number exactly once", () => {
    const result = shuffle(50, 0);

    expect(new Set(result).size).toBe(50);
    expect([...result].sort((a, b) => a - b)).toEqual(
      Array.from({ length: 50 }, (_, i) => i)
    );
  });

  it("supports a lowest number of zero", () => {
    expect(shuffle(1, 0)).toEqual([0]);
  });
});
