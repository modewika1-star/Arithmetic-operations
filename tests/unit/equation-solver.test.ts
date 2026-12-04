import { describe, expect, it } from "vitest";
import { solveLinearEquation, solveQuadraticEquation } from "../../src/lib/math/equation-solver";

describe("linear equation solver", () => {
  it("solves a linear equation", () => {
    const result = solveLinearEquation(3, 7, 25);
    expect(result.roots).toEqual([6]);
    expect(result.answer).toBe("x = 6");
  });

  it("detects an identity with infinitely many solutions", () => {
    expect(solveLinearEquation(0, 4, 4).status).toBe("infinite");
  });

  it("detects an inconsistent equation", () => {
    expect(solveLinearEquation(0, 4, 5).status).toBe("none");
  });

  it("rejects non-finite coefficients", () => {
    expect(() => solveLinearEquation(Number.NaN, 1, 2)).toThrow();
  });
});

describe("quadratic equation solver", () => {
  it("solves two distinct real roots and offers factorization", () => {
    const result = solveQuadraticEquation(1, -5, 6);
    expect(result.roots).toEqual([2, 3]);
    expect(result.alternative?.title).toContain("Factorization");
  });

  it("solves a repeated root", () => {
    const result = solveQuadraticEquation(1, -4, 4);
    expect(result.roots).toEqual([2]);
    expect(result.answer).toContain("repeated root");
  });

  it("returns a complex pair when the discriminant is negative", () => {
    const result = solveQuadraticEquation(1, 0, 1);
    expect(result.status).toBe("complex");
    expect(result.answer).toBe("x = 0 ± 1i");
  });

  it("reduces to a linear equation when the quadratic coefficient is zero", () => {
    const result = solveQuadraticEquation(0, 2, 8);
    expect(result.roots).toEqual([-4]);
    expect(result.title).toBe("Reduced to a linear equation");
  });
});
