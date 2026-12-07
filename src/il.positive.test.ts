import { describe, expect, it } from "vitest";
import { hasPositiveIl, isZeroIl } from "./il";

describe("hasPositiveIl", () => {
  it("is false at 1:1 and true at 2:1", () => {
    expect(isZeroIl(1n, 1n)).toBe(true);
    expect(hasPositiveIl(1n, 1n)).toBe(false);
    expect(hasPositiveIl(2n, 1n)).toBe(true);
  });
});
