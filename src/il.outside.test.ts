import { describe, expect, it } from "vitest";
import { insideSymmetric, isOutsideSymmetric, isUnitRatio } from "./il";

describe("isOutsideSymmetric", () => {
  it("is true for 4/1 against a 2x band", () => {
    // width 2/1 → band [1/2, 2/1]; 4/1 is outside
    expect(insideSymmetric(4n, 1n, 2n, 1n)).toBe(false);
    expect(isOutsideSymmetric(4n, 1n, 2n, 1n)).toBe(true);
    expect(isUnitRatio(1n, 1n)).toBe(true);
    expect(isOutsideSymmetric(1n, 1n, 2n, 1n)).toBe(false);
  });
});
