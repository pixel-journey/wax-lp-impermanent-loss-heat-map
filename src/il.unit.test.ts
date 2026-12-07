import { describe, expect, it } from "vitest";
import { hasPositiveIl, isUnitRatio, isZeroIl } from "./il";

describe("isUnitRatio", () => {
  it("is true only when num equals den", () => {
    expect(isUnitRatio(1n, 1n)).toBe(true);
    expect(isZeroIl(1n, 1n)).toBe(true);
    expect(isUnitRatio(2n, 1n)).toBe(false);
    expect(hasPositiveIl(2n, 1n)).toBe(true);
  });
});
