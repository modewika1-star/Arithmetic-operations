import { describe, expect, it } from "vitest";
import { mathCategories, mathProblems } from "../../src/data/math-problems";

describe("mathematics problem library", () => {
  it("contains examples across every declared subject area", () => {
    expect(mathProblems.length).toBeGreaterThanOrEqual(25);
    for (const category of mathCategories) {
      expect(mathProblems.some((problem) => problem.categoryId === category.id)).toBe(true);
    }
  });

  it("uses unique stable problem identifiers", () => {
    const ids = mathProblems.map((problem) => problem.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("provides a question, requested result, formula and worked method for every problem", () => {
    for (const problem of mathProblems) {
      expect(problem.question.en.length).toBeGreaterThan(10);
      expect(problem.question.ar.length).toBeGreaterThan(5);
      expect(problem.required.en.length).toBeGreaterThan(2);
      expect(problem.formula.length).toBeGreaterThan(0);
      expect(problem.answer.en.length).toBeGreaterThan(0);
      expect(problem.methods.length).toBeGreaterThan(0);
      for (const method of problem.methods) {
        expect(method.steps.length).toBeGreaterThan(0);
        expect(["beginner", "intermediate", "advanced"]).toContain(method.difficulty);
      }
    }
  });
});
