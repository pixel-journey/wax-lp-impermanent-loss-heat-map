import { describe, expect, it } from "vitest";
import { feesCoverIl, ilMagnitudeBps, isUncovered, isZeroIl } from "./il";

describe("isUncovered", () => {
  it("is true when fees do not cover 4x IL and false when they do", () => {
    const mag = ilMagnitudeBps(1n, 4n);
    expect(mag).toBe(2000n);
    expect(isZeroIl(1n, 1n)).toBe(true);
    expect(feesCoverIl(1n, 4n, 0n)).toEqual({
      ok: true,
      ilMag: 2000n,
      covered: false,
      gap: 2000n,
    });
    expect(isUncovered(1n, 4n, 0n)).toEqual({ ok: true, uncovered: true });
    expect(isUncovered(1n, 4n, 2000n)).toEqual({ ok: true, uncovered: false });
  });
});
