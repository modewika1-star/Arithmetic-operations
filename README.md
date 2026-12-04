# Mathverse

A bilingual mathematics learning workspace built with React, TypeScript and Vite. Mathverse combines a curated library of worked problems with alternative solution methods, difficulty labels, interactive practice, and practical equation tools.

> The library is designed to grow. It covers major mathematical subjects with carefully structured examples; it does not claim to contain every mathematical problem ever written.

## What is included

- **A structured problem library** across arithmetic, number theory, algebra, geometry, trigonometry, calculus, linear algebra, probability, statistics, discrete mathematics, financial mathematics, engineering mathematics, complex numbers, differential equations and optimization.
- **Worked solutions** with the problem statement, given information, requested result, key formula, step-by-step methods, final answer and a short explanation.
- **Alternative methods** where they are useful, each labelled beginner, intermediate or advanced.
- **Math tools** for arithmetic expressions, linear equations and quadratic equations, including special cases and complex roots.
- **Interactive practice** with multiple-choice questions, instant feedback and a score summary.
- **Arabic and English interface** with RTL/LTR layout switching.
- **Saved problems** stored locally in the browser.
- **Dark and light themes**, responsive layouts, keyboard focus styles and reduced-motion support.

## Mathematics coverage

| Subject | Example coverage |
| --- | --- |
| Arithmetic | Percentages, fractions, ratios and operations |
| Number theory | GCD, divisibility and prime factorization |
| Algebra | Linear equations, quadratics and systems |
| Geometry | Circle area, triangle area and Pythagoras |
| Trigonometry | Sine rule and triangle relationships |
| Calculus | Limits, derivatives and definite integrals |
| Linear algebra | Determinants and systems of equations |
| Probability | Dice outcomes and Bayes' theorem |
| Statistics | Mean and sample standard deviation |
| Discrete mathematics | Combinations and counting |
| Financial mathematics | Simple and compound interest |
| Engineering mathematics | Ohm's law and uniform acceleration |
| Complex numbers | Operations with real and imaginary parts |
| Differential equations | Separable first-order equations |
| Optimization | Maximum area under a fixed perimeter |

Each record is stored as structured data so new subjects, problems, translations, methods and verification notes can be added without redesigning the interface.

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (CSS-first project setup)
- Lucide React icons
- Decimal.js and Math.js-backed arithmetic expression parser
- Vitest for unit tests
- Oxlint for static analysis

## Getting started

Requirements: Node.js compatible with the Vite version in package.json and npm.

    npm install
    npm run dev

Open the local URL printed by Vite.

## Available scripts

| Command | Purpose |
| --- | --- |
| npm run dev | Start the development server |
| npm run build | Type-check and create the production build |
| npm run preview | Preview the production build locally |
| npm run test | Run the unit test suite |
| npm run test:watch | Run tests in watch mode |
| npm run typecheck | Run TypeScript project checks |
| npm run lint | Run Oxlint |

## Project structure

    src/
    ├── data/
    │   └── math-problems.ts       # Categories and bilingual worked examples
    ├── lib/
    │   ├── math/
    │   │   ├── arithmetic-engine.ts
    │   │   └── equation-solver.ts
    │   └── numbers/
    │       └── number-utils.ts
    ├── App.tsx                    # Main application experience
    ├── App.css                    # Product UI and responsive design
    ├── index.css                  # Global styles and Tailwind v4 import
    └── main.tsx                   # React entry point

    tests/
    └── unit/
        ├── arithmetic-engine.test.ts
        ├── number-utils.test.ts
        ├── equation-solver.test.ts
        └── problem-library.test.ts

## Solution and verification principles

Mathverse aims to make the reasoning visible, not merely display a final number.

- State the givens and the quantity being requested.
- Show the formula and each meaningful transformation.
- Distinguish exact answers from decimal approximations.
- Label alternative methods by their learning difficulty.
- Preserve important assumptions, such as a right-angle condition or constant acceleration.
- Treat the catalogue as curated educational material that should be reviewed and expanded over time.

The current interactive equation solver handles linear equations of the form ax + b = c and quadratic equations of the form ax² + bx + c = 0. The expression calculator intentionally supports a restricted arithmetic grammar rather than arbitrary code execution.

## Roadmap

- Expand the problem library with reviewed examples and more solution methods.
- Add topic-level learning paths and prerequisites.
- Add graphing, symbolic manipulation and geometry visualizations.
- Add more practice sets and difficulty progression.
- Attach explicit source and verification metadata to advanced mathematical records.

## Credits

Created by [7ijazi](https://7ijazi.vercel.app/)

Made in 2026 · © 2026 All Rights Reserved
