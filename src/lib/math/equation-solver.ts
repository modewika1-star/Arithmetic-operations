export interface AlternativeSolution {
  title: string;
  steps: string[];
}

export interface EquationSolution {
  title: string;
  steps: string[];
  answer: string;
  roots: number[];
  alternative?: AlternativeSolution;
  status: "unique" | "none" | "infinite" | "real" | "complex";
}

function assertFinite(values: number[]): void {
  if (!values.every(Number.isFinite)) {
    throw new Error("All coefficients must be valid finite numbers.");
  }
}

function formatNumber(value: number): string {
  if (Object.is(value, -0)) return "0";
  if (Number.isInteger(value)) return String(value);
  return String(Number(value.toFixed(8)));
}

export function solveLinearEquation(a: number, b: number, c: number): EquationSolution {
  assertFinite([a, b, c]);

  if (a === 0) {
    if (b === c) {
      return {
        title: "Linear equation",
        steps: ["The coefficient of x is zero.", "Both sides are equal, so every real value of x satisfies the equation."],
        answer: "Infinitely many solutions",
        roots: [],
        status: "infinite",
      };
    }

    return {
      title: "Linear equation",
      steps: ["The coefficient of x is zero.", "The remaining statement is false, so no value of x can satisfy the equation."],
      answer: "No solution",
      roots: [],
      status: "none",
    };
  }

  const x = (c - b) / a;
  return {
    title: "Linear equation",
    steps: [
      "Start with ax + b = c.",
      "Subtract b from both sides: ax = c − b.",
      "Divide both sides by a: x = (c − b) / a.",
      "Substitute the coefficients: x = (" + formatNumber(c) + " − " + formatNumber(b) + ") / " + formatNumber(a) + ".",
    ],
    answer: "x = " + formatNumber(x),
    roots: [x],
    status: "unique",
  };
}

export function solveQuadraticEquation(a: number, b: number, c: number): EquationSolution {
  assertFinite([a, b, c]);

  if (a === 0) {
    const linear = solveLinearEquation(b, c, 0);
    return { ...linear, title: "Reduced to a linear equation", steps: ["Because a = 0, the equation is not quadratic.", ...linear.steps] };
  }

  const discriminant = b * b - 4 * a * c;
  const denominator = 2 * a;
  const baseSteps = [
    "Start with ax² + bx + c = 0.",
    "Use the quadratic formula: x = (−b ± √(b² − 4ac)) / 2a.",
    "Calculate the discriminant: Δ = b² − 4ac = " + formatNumber(discriminant) + ".",
  ];

  if (discriminant < 0) {
    const realPart = -b / denominator;
    const imaginaryPart = Math.sqrt(-discriminant) / Math.abs(denominator);
    return {
      title: "Quadratic equation",
      steps: [...baseSteps, "Since Δ is negative, there are no real roots.", "The solutions are a complex-conjugate pair."],
      answer: "x = " + formatNumber(realPart) + " ± " + formatNumber(imaginaryPart) + "i",
      roots: [],
      status: "complex",
    };
  }

  if (discriminant === 0) {
    const root = -b / denominator;
    return {
      title: "Quadratic equation",
      steps: [...baseSteps, "Since Δ = 0, the equation has one repeated real root.", "x = −b / 2a = " + formatNumber(root) + "."],
      answer: "x = " + formatNumber(root) + " (repeated root)",
      roots: [root],
      status: "real",
    };
  }

  const squareRoot = Math.sqrt(discriminant);
  const roots = [(-b - squareRoot) / denominator, (-b + squareRoot) / denominator].sort((left, right) => left - right);
  const steps = [
    ...baseSteps,
    "Take the square root of the discriminant: √Δ = " + formatNumber(squareRoot) + ".",
    "Substitute both signs into the formula.",
    "The two real roots are " + formatNumber(roots[0]) + " and " + formatNumber(roots[1]) + ".",
  ];

  let alternative: AlternativeSolution | undefined;
  if (a === 1 && roots.every(Number.isInteger)) {
    alternative = {
      title: "Factorization (usually quicker for integer roots)",
      steps: [
        "Find two numbers whose product is c = " + formatNumber(c) + " and whose sum is b = " + formatNumber(b) + ".",
        "Those numbers are " + formatNumber(-roots[0]) + " and " + formatNumber(-roots[1]) + ".",
        "Rewrite the equation as (x − " + formatNumber(roots[0]) + ")(x − " + formatNumber(roots[1]) + ") = 0.",
        "Set each factor to zero: x = " + formatNumber(roots[0]) + " or x = " + formatNumber(roots[1]) + ".",
      ],
    };
  }

  return {
    title: "Quadratic equation",
    steps,
    answer: "x₁ = " + formatNumber(roots[0]) + ", x₂ = " + formatNumber(roots[1]),
    roots,
    alternative,
    status: "real",
  };
}
