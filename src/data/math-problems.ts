export type Locale = "en" | "ar";
export type Localized = Record<Locale, string>;
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface MathCategory {
  id: string;
  name: Localized;
  description: Localized;
}

export interface SolutionMethod {
  id: string;
  name: Localized;
  difficulty: Difficulty;
  steps: Localized[];
}

export interface MathProblem {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  title: Localized;
  question: Localized;
  givens: Localized[];
  required: Localized;
  formula: string;
  answer: Localized;
  explanation: Localized;
  methods: SolutionMethod[];
}

const t = (en: string, ar: string): Localized => ({ en, ar });

export const mathCategories: MathCategory[] = [
  { id: "arithmetic", name: t("Arithmetic", "الحساب"), description: t("Numbers, fractions, ratios and percentages", "الأعداد والكسور والنسب المئوية") },
  { id: "number-theory", name: t("Number theory", "نظرية الأعداد"), description: t("Divisibility, primes, factors and integers", "القسمة والأعداد الأولية والعوامل") },
  { id: "algebra", name: t("Algebra", "الجبر"), description: t("Equations, expressions, inequalities and systems", "المعادلات والتعبيرات والمتباينات والأنظمة") },
  { id: "geometry", name: t("Geometry", "الهندسة"), description: t("Shapes, lengths, areas and measurements", "الأشكال والأطوال والمساحات والقياسات") },
  { id: "trigonometry", name: t("Trigonometry", "حساب المثلثات"), description: t("Angles, triangles and trigonometric ratios", "الزوايا والمثلثات والنسب المثلثية") },
  { id: "calculus", name: t("Calculus", "التفاضل والتكامل"), description: t("Limits, derivatives and integrals", "النهايات والمشتقات والتكاملات") },
  { id: "linear-algebra", name: t("Linear algebra", "الجبر الخطي"), description: t("Matrices, determinants and vector spaces", "المصفوفات والمحددات والفضاءات المتجهية") },
  { id: "probability", name: t("Probability", "الاحتمالات"), description: t("Events, outcomes and conditional probability", "الأحداث والنواتج والاحتمالات الشرطية") },
  { id: "statistics", name: t("Statistics", "الإحصاء"), description: t("Data, averages, spread and inference", "البيانات والمتوسطات والتشتت والاستدلال") },
  { id: "discrete-math", name: t("Discrete mathematics", "الرياضيات المتقطعة"), description: t("Counting, combinations and finite structures", "العد والتوافيق والبنى المنفصلة") },
  { id: "financial-math", name: t("Financial mathematics", "الرياضيات المالية"), description: t("Interest, growth and money over time", "الفائدة والنمو والقيمة عبر الزمن") },
  { id: "engineering", name: t("Engineering mathematics", "رياضيات الهندسة"), description: t("Practical models, motion and electrical laws", "النماذج التطبيقية والحركة والقوانين الكهربائية") },
  { id: "complex", name: t("Complex numbers", "الأعداد المركبة"), description: t("Real and imaginary components", "الأجزاء الحقيقية والتخيلية") },
  { id: "differential-equations", name: t("Differential equations", "المعادلات التفاضلية"), description: t("Functions defined through their rates of change", "الدوال الموصوفة بمعدلات تغيرها") },
  { id: "optimization", name: t("Optimization", "التحسين الأمثل"), description: t("Finding the best value under constraints", "إيجاد أفضل قيمة تحت قيود محددة") },
];

export const mathProblems: MathProblem[] = [
  {
    id: "percentage-of-a-number", categoryId: "arithmetic", difficulty: "beginner",
    title: t("Find a percentage of a number", "إيجاد نسبة مئوية من عدد"),
    question: t("A jacket costs 250. What is 18% of its price?", "سعر سترة 250. كم تساوي 18% من السعر؟"),
    givens: [t("Whole = 250", "العدد الكلي = 250"), t("Percentage = 18%", "النسبة = 18%")],
    required: t("Calculate 18% of 250.", "احسب 18% من 250."),
    formula: "part = whole × (percentage ÷ 100)",
    answer: t("45", "45"),
    explanation: t("18% means 18 out of every 100. Multiplying by 0.18 gives the same proportion.", "تعني 18% مقدار 18 من كل 100. والضرب في 0.18 يعطي النسبة نفسها."),
    methods: [
      { id: "decimal-multiplier", name: t("Decimal multiplier", "الضرب في الصورة العشرية"), difficulty: "beginner", steps: [t("Convert 18% to a decimal: 18 ÷ 100 = 0.18.", "حوّل 18% إلى عدد عشري: 18 ÷ 100 = 0.18."), t("Multiply the whole by the decimal: 250 × 0.18.", "اضرب العدد الكلي في العدد العشري: 250 × 0.18."), t("The result is 45.", "الناتج هو 45.")] },
      { id: "split-percent", name: t("Split the percentage", "تجزئة النسبة"), difficulty: "intermediate", steps: [t("10% of 250 = 25.", "10% من 250 = 25."), t("5% of 250 = 12.5 and 3% = 7.5.", "5% من 250 = 12.5 و3% = 7.5."), t("Add the parts: 25 + 12.5 + 7.5 = 45.", "اجمع الأجزاء: 25 + 12.5 + 7.5 = 45.")] },
    ],
  },
  {
    id: "add-fractions", categoryId: "arithmetic", difficulty: "beginner",
    title: t("Add fractions with unlike denominators", "جمع كسور بمقامات مختلفة"),
    question: t("Calculate 3/4 + 2/3 and simplify the result.", "احسب 3/4 + 2/3 وبسّط الناتج."),
    givens: [t("First fraction = 3/4", "الكسر الأول = 3/4"), t("Second fraction = 2/3", "الكسر الثاني = 2/3")],
    required: t("Find the sum in simplest form.", "أوجد المجموع في أبسط صورة."),
    formula: "a/b + c/d = (ad + bc) / bd",
    answer: t("17/12 = 1 5/12", "17/12 = 1 و5/12"),
    explanation: t("Fractions must refer to the same-sized parts before their numerators can be added.", "لا بد أن تمثل الكسور أجزاءً من الحجم نفسه قبل جمع البسطين."),
    methods: [
      { id: "common-denominator", name: t("Common denominator", "المقام المشترك"), difficulty: "beginner", steps: [t("The least common denominator of 4 and 3 is 12.", "المضاعف المشترك الأصغر للمقامين 4 و3 هو 12."), t("Convert: 3/4 = 9/12 and 2/3 = 8/12.", "حوّل: 3/4 = 9/12 و2/3 = 8/12."), t("Add: 9/12 + 8/12 = 17/12 = 1 5/12.", "اجمع: 9/12 + 8/12 = 17/12 = 1 و5/12.")] },
      { id: "cross-add", name: t("Cross multiplication", "الضرب التبادلي"), difficulty: "intermediate", steps: [t("Multiply across the opposite denominators: 3×3 and 2×4.", "اضرب كل بسط في المقام المقابل: 3×3 و2×4."), t("Add the products and multiply the denominators: (9+8)/(4×3).", "اجمع حاصلَي الضرب واضرب المقامين: (9+8)/(4×3)."), t("Simplify the result: 17/12 = 1 5/12.", "بسّط الناتج: 17/12 = 1 و5/12.")] },
    ],
  },
  {
    id: "greatest-common-divisor", categoryId: "number-theory", difficulty: "beginner",
    title: t("Greatest common divisor", "القاسم المشترك الأكبر"),
    question: t("Find the greatest common divisor of 84 and 126.", "أوجد القاسم المشترك الأكبر للعددين 84 و126."),
    givens: [t("a = 84", "أ = 84"), t("b = 126", "ب = 126")],
    required: t("Find gcd(84, 126).", "أوجد gcd(84, 126)."),
    formula: "gcd(a, b) = gcd(b, a mod b)",
    answer: t("42", "42"),
    explanation: t("The GCD is the largest positive integer that divides both numbers without a remainder.", "القاسم المشترك الأكبر هو أكبر عدد صحيح موجب يقسم العددين دون باقٍ."),
    methods: [
      { id: "euclidean", name: t("Euclidean algorithm", "خوارزمية إقليدس"), difficulty: "beginner", steps: [t("126 = 84×1 + 42.", "126 = 84×1 + 42."), t("84 = 42×2 + 0.", "84 = 42×2 + 0."), t("The last non-zero remainder is 42.", "آخر باقٍ غير صفري هو 42.")] },
      { id: "prime-factors", name: t("Prime factorization", "التحليل إلى عوامل أولية"), difficulty: "intermediate", steps: [t("84 = 2² × 3 × 7.", "84 = 2² × 3 × 7."), t("126 = 2 × 3² × 7.", "126 = 2 × 3² × 7."), t("Multiply common primes using the smaller exponents: 2 × 3 × 7 = 42.", "اضرب العوامل المشتركة بأصغر أسس: 2 × 3 × 7 = 42.")] },
    ],
  },
  {
    id: "prime-factorization-360", categoryId: "number-theory", difficulty: "beginner",
    title: t("Prime factorization", "التحليل إلى عوامل أولية"),
    question: t("Express 360 as a product of prime factors.", "حلّل العدد 360 إلى حاصل ضرب عوامل أولية."),
    givens: [t("Integer n = 360", "العدد الصحيح ن = 360")],
    required: t("Write the prime factorization of 360 using exponents.", "اكتب التحليل الأولي للعدد 360 باستخدام الأسس."),
    formula: "n = p₁ᵃ × p₂ᵇ × …",
    answer: t("360 = 2³ × 3² × 5", "360 = 2³ × 3² × 5"),
    explanation: t("A prime factorization uses only prime numbers, each raised to its total multiplicity.", "يتكوّن التحليل الأولي من أعداد أولية فقط، ويُرفع كل عامل إلى عدد مرات تكراره."),
    methods: [
      { id: "division-ladder", name: t("Repeated division", "القسمة المتكررة"), difficulty: "beginner", steps: [t("Divide by 2 repeatedly: 360 → 180 → 90 → 45.", "اقسم على 2 تكرارًا: 360 ← 180 ← 90 ← 45."), t("Divide 45 by 3 twice: 45 → 15 → 5.", "اقسم 45 على 3 مرتين: 45 ← 15 ← 5."), t("The remaining 5 is prime, so the factors are 2³ × 3² × 5.", "العدد المتبقي 5 أولي، إذن العوامل 2³ × 3² × 5.")] },
    ],
  },
  {
    id: "linear-equation", categoryId: "algebra", difficulty: "beginner",
    title: t("Solve a linear equation", "حل معادلة خطية"),
    question: t("Solve 3x + 7 = 25.", "حل المعادلة 3x + 7 = 25."),
    givens: [t("3x + 7 = 25", "3س + 7 = 25")],
    required: t("Find the value of x.", "أوجد قيمة س."),
    formula: "ax + b = c  ⇒  x = (c − b) / a",
    answer: t("x = 6", "س = 6"),
    explanation: t("Keep the equation balanced by applying the same operation to both sides.", "حافظ على توازن المعادلة بإجراء العملية نفسها على الطرفين."),
    methods: [
      { id: "inverse-operations", name: t("Inverse operations", "العمليات العكسية"), difficulty: "beginner", steps: [t("Subtract 7 from both sides: 3x = 18.", "اطرح 7 من الطرفين: 3س = 18."), t("Divide both sides by 3: x = 6.", "اقسم الطرفين على 3: س = 6."), t("Check: 3(6) + 7 = 25.", "تحقق: 3(6) + 7 = 25.")] },
      { id: "balance-method", name: t("Balance method", "طريقة الميزان"), difficulty: "beginner", steps: [t("Think of both sides as equal weights.", "اعتبر طرفَي المعادلة كفتَي ميزان متساويتين."), t("Remove 7 from each side, leaving 3x = 18.", "أزل 7 من كل طرف، فيتبقى 3س = 18."), t("Split 18 equally into 3 groups: x = 6.", "قسّم 18 بالتساوي إلى 3 مجموعات: س = 6.")] },
    ],
  },
  {
    id: "quadratic-equation", categoryId: "algebra", difficulty: "intermediate",
    title: t("Solve a quadratic equation", "حل معادلة تربيعية"),
    question: t("Solve x² − 5x + 6 = 0.", "حل المعادلة س² − 5س + 6 = 0."),
    givens: [t("a = 1, b = −5, c = 6", "أ = 1، ب = −5، ج = 6")],
    required: t("Find every real root.", "أوجد جميع الجذور الحقيقية."),
    formula: "x = (−b ± √(b² − 4ac)) / 2a",
    answer: t("x = 2 or x = 3", "س = 2 أو س = 3"),
    explanation: t("The discriminant is positive, so the equation has two distinct real roots.", "المميّز موجب، لذلك للمعادلة جذران حقيقيان مختلفان."),
    methods: [
      { id: "factorization", name: t("Factorization", "التحليل إلى عوامل"), difficulty: "beginner", steps: [t("Find two numbers whose product is 6 and sum is −5: −2 and −3.", "ابحث عن عددين حاصل ضربهما 6 ومجموعهما −5: وهما −2 و−3."), t("Rewrite as (x − 2)(x − 3) = 0.", "أعد كتابة المعادلة: (س − 2)(س − 3) = 0."), t("Set each factor to zero: x = 2 or x = 3.", "اجعل كل عامل يساوي صفرًا: س = 2 أو س = 3.")] },
      { id: "quadratic-formula", name: t("Quadratic formula", "القانون العام"), difficulty: "intermediate", steps: [t("Calculate the discriminant: Δ = (−5)² − 4(1)(6) = 1.", "احسب المميّز: Δ = (−5)² − 4(1)(6) = 1."), t("Substitute: x = (5 ± √1) / 2.", "عوّض: س = (5 ± √1) / 2."), t("The roots are (5−1)/2 = 2 and (5+1)/2 = 3.", "الجذران هما (5−1)/2 = 2 و(5+1)/2 = 3.")] },
    ],
  },
  {
    id: "linear-system", categoryId: "algebra", difficulty: "intermediate",
    title: t("Solve a system of two equations", "حل نظام من معادلتين"),
    question: t("Solve 2x + y = 11 and x − y = 1.", "حل النظام: 2س + ص = 11، و س − ص = 1."),
    givens: [t("2x + y = 11", "2س + ص = 11"), t("x − y = 1", "س − ص = 1")],
    required: t("Find the ordered pair (x, y).", "أوجد الزوج المرتب (س، ص)."),
    formula: "2x + y = 11,  x − y = 1",
    answer: t("x = 4, y = 3", "س = 4، ص = 3"),
    explanation: t("A solution must satisfy both equations at the same time.", "يجب أن يحقق الحل المعادلتين في الوقت نفسه."),
    methods: [
      { id: "substitution", name: t("Substitution", "التعويض"), difficulty: "beginner", steps: [t("From x − y = 1, get y = x − 1.", "من س − ص = 1 نحصل على ص = س − 1."), t("Substitute into the first equation: 2x + x − 1 = 11.", "عوّض في المعادلة الأولى: 2س + س − 1 = 11."), t("Solve 3x = 12, so x = 4 and y = 3.", "حل 3س = 12، إذن س = 4 و ص = 3.")] },
      { id: "elimination", name: t("Elimination", "الحذف"), difficulty: "intermediate", steps: [t("Add the equations: (2x+y) + (x−y) = 11+1.", "اجمع المعادلتين: (2س+ص) + (س−ص) = 11+1."), t("The y terms cancel, giving 3x = 12, so x = 4.", "يُحذف حد ص، فنحصل على 3س = 12، أي س = 4."), t("Substitute x = 4 into x − y = 1 to get y = 3.", "عوّض بس = 4 في س − ص = 1 لتحصل على ص = 3.")] },
    ],
  },
  {
    id: "circle-area", categoryId: "geometry", difficulty: "beginner",
    title: t("Area of a circle", "مساحة الدائرة"),
    question: t("A circle has a radius of 5 cm. Find its area.", "دائرة نصف قطرها 5 سم. أوجد مساحتها."),
    givens: [t("Radius r = 5 cm", "نصف القطر نق = 5 سم")],
    required: t("Find the area in square centimetres.", "أوجد المساحة بالسنتيمتر المربع."),
    formula: "A = πr²",
    answer: t("25π cm² ≈ 78.54 cm²", "25π سم² ≈ 78.54 سم²"),
    explanation: t("The area grows with the square of the radius, not linearly with the radius.", "تتناسب المساحة مع مربع نصف القطر، وليس مع نصف القطر نفسه."),
    methods: [
      { id: "substitute-radius", name: t("Direct substitution", "التعويض المباشر"), difficulty: "beginner", steps: [t("Write the formula A = πr².", "اكتب القانون: م = π × نق²."), t("Substitute r = 5: A = π × 5² = 25π.", "عوّض بنق = 5: م = π × 5² = 25π."), t("Using π ≈ 3.14159 gives A ≈ 78.54 cm².", "باستخدام π ≈ 3.14159 نحصل على م ≈ 78.54 سم².")] },
    ],
  },
  {
    id: "heron-triangle", categoryId: "geometry", difficulty: "intermediate",
    title: t("Triangle area using Heron's formula", "مساحة مثلث بصيغة هيرون"),
    question: t("Find the area of a triangle with side lengths 13, 14 and 15 cm.", "أوجد مساحة مثلث أطوال أضلاعه 13 و14 و15 سم."),
    givens: [t("a = 13 cm, b = 14 cm, c = 15 cm", "أ = 13 سم، ب = 14 سم، ج = 15 سم")],
    required: t("Find the triangle's area.", "أوجد مساحة المثلث."),
    formula: "s = (a+b+c)/2,  A = √(s(s−a)(s−b)(s−c))",
    answer: t("84 cm²", "84 سم²"),
    explanation: t("Heron's formula finds area from the three side lengths without needing a height.", "تُوجد صيغة هيرون المساحة من أطوال الأضلاع الثلاثة دون الحاجة إلى معرفة الارتفاع."),
    methods: [
      { id: "heron", name: t("Heron's formula", "قانون هيرون"), difficulty: "intermediate", steps: [t("Find the semiperimeter: s = (13+14+15)/2 = 21.", "احسب نصف المحيط: نق المحيط = (13+14+15)/2 = 21."), t("Substitute: A = √(21×8×7×6).", "عوّض: م = √(21×8×7×6)."), t("A = √7056 = 84 cm².", "م = √7056 = 84 سم².")] },
      { id: "height-method", name: t("Base and height", "القاعدة والارتفاع"), difficulty: "advanced", steps: [t("Choose 14 cm as the base. The altitude splits it into segments 5 cm and 9 cm.", "اختر 14 سم قاعدة. يقسم الارتفاع القاعدة إلى جزأين طولهما 5 سم و9 سم."), t("Using Pythagoras with the 13 cm side: h² = 13² − 5² = 144, so h = 12 cm.", "باستخدام فيثاغورس مع الضلع 13 سم: الارتفاع² = 13² − 5² = 144، إذن الارتفاع = 12 سم."), t("Area = ½ × 14 × 12 = 84 cm².", "المساحة = ½ × 14 × 12 = 84 سم².")] },
    ],
  },
  {
    id: "pythagorean-theorem", categoryId: "geometry", difficulty: "beginner",
    title: t("Pythagorean theorem", "نظرية فيثاغورس"),
    question: t("A right triangle has legs of 6 cm and 8 cm. Find the hypotenuse.", "مثلث قائم ضلعاه القائمان 6 سم و8 سم. أوجد الوتر."),
    givens: [t("a = 6 cm, b = 8 cm", "أ = 6 سم، ب = 8 سم")],
    required: t("Find the hypotenuse c.", "أوجد الوتر ج."),
    formula: "c² = a² + b²",
    answer: t("c = 10 cm", "ج = 10 سم"),
    explanation: t("The theorem applies only to right-angled triangles; c is the side opposite the right angle.", "تنطبق النظرية على المثلثات القائمة فقط، والوتر هو الضلع المقابل للزاوية القائمة."),
    methods: [
      { id: "pythagoras", name: t("Pythagorean formula", "قانون فيثاغورس"), difficulty: "beginner", steps: [t("Substitute: c² = 6² + 8².", "عوّض: ج² = 6² + 8²."), t("Calculate: c² = 36 + 64 = 100.", "احسب: ج² = 36 + 64 = 100."), t("Take the positive square root: c = 10 cm.", "خذ الجذر التربيعي الموجب: ج = 10 سم.")] },
    ],
  },
  {
    id: "sine-rule", categoryId: "trigonometry", difficulty: "intermediate",
    title: t("Apply the sine rule", "استخدام قانون الجيب"),
    question: t("In a triangle, side a = 10 cm, angle A = 30° and angle B = 45°. Find side b.", "في مثلث، الضلع أ = 10 سم والزاوية أ = 30° والزاوية ب = 45°. أوجد الضلع ب."),
    givens: [t("a = 10 cm", "أ = 10 سم"), t("A = 30°, B = 45°", "∠أ = 30°، ∠ب = 45°")],
    required: t("Find the length of side b.", "أوجد طول الضلع ب."),
    formula: "a/sin(A) = b/sin(B)",
    answer: t("b = 10√2 ≈ 14.14 cm", "ب = 10√2 ≈ 14.14 سم"),
    explanation: t("The sine rule links each side to the sine of its opposite angle.", "يربط قانون الجيب كل ضلع بجيب الزاوية المقابلة له."),
    methods: [
      { id: "sine-rule-direct", name: t("Direct sine rule", "قانون الجيب مباشرة"), difficulty: "intermediate", steps: [t("Rearrange: b = a × sin(B) / sin(A).", "أعد الترتيب: ب = أ × جا(ب) ÷ جا(أ)."), t("Substitute: b = 10 × sin(45°) / sin(30°).", "عوّض: ب = 10 × جا(45°) ÷ جا(30°)."), t("b = 10 × (√2/2) ÷ (1/2) = 10√2 ≈ 14.14 cm.", "ب = 10 × (√2/2) ÷ (1/2) = 10√2 ≈ 14.14 سم.")] },
    ],
  },
  {
    id: "polynomial-derivative", categoryId: "calculus", difficulty: "intermediate",
    title: t("Differentiate a polynomial", "اشتقاق كثيرة حدود"),
    question: t("Differentiate f(x) = x³ + 2x² − 5x and evaluate f′(2).", "اشتق الدالة د(س) = س³ + 2س² − 5س ثم أوجد د′(2)."),
    givens: [t("f(x) = x³ + 2x² − 5x", "د(س) = س³ + 2س² − 5س"), t("x = 2", "س = 2")],
    required: t("Find f′(2).", "أوجد د′(2)."),
    formula: "d/dx (xⁿ) = n xⁿ⁻¹",
    answer: t("f′(x) = 3x² + 4x − 5, so f′(2) = 15", "د′(س) = 3س² + 4س − 5، وبالتالي د′(2) = 15"),
    explanation: t("Differentiation gives the instantaneous rate of change of the function.", "يعطي التفاضل معدل التغير اللحظي للدالة."),
    methods: [
      { id: "power-rule", name: t("Power rule", "قاعدة القوة"), difficulty: "beginner", steps: [t("Differentiate x³ to get 3x².", "مشتقة س³ هي 3س²."), t("Differentiate 2x² to get 4x, and −5x to get −5.", "مشتقة 2س² هي 4س، ومشتقة −5س هي −5."), t("Substitute x = 2: 3(4) + 8 − 5 = 15.", "عوّض بس = 2: 3(4) + 8 − 5 = 15.")] },
      { id: "first-principles-caution", name: t("Derivative definition (conceptual)", "تعريف المشتقة (فهم الفكرة)"), difficulty: "advanced", steps: [t("Use f′(x) = lim[h→0] (f(x+h) − f(x))/h.", "استخدم د′(س) = نهاية (د(س+هـ) − د(س))/هـ عندما هـ تقترب من صفر."), t("Expand the polynomial, cancel equal terms and factor out h.", "وسّع كثيرة الحدود، واختصر الحدود المتساوية ثم أخرج هـ عاملًا مشتركًا."), t("After taking the limit, the derivative is 3x² + 4x − 5; at x=2 it is 15.", "بعد حساب النهاية تكون المشتقة 3س² + 4س − 5، وقيمتها عند س=2 تساوي 15.")] },
    ],
  },
  {
    id: "definite-integral", categoryId: "calculus", difficulty: "intermediate",
    title: t("Evaluate a definite integral", "حساب تكامل محدد"),
    question: t("Evaluate the integral of 3x² + 1 from x = 0 to x = 2.", "احسب تكامل 3س² + 1 من س = 0 إلى س = 2."),
    givens: [t("Integrand = 3x² + 1", "الدالة تحت التكامل = 3س² + 1"), t("Lower bound = 0, upper bound = 2", "الحد الأدنى = 0، الحد الأعلى = 2")],
    required: t("Find the exact value of the definite integral.", "أوجد القيمة الدقيقة للتكامل المحدد."),
    formula: "∫ₐᵇ f(x) dx = F(b) − F(a)",
    answer: t("10", "10"),
    explanation: t("A definite integral accumulates signed area over the interval.", "يجمع التكامل المحدد المساحة الموقّعة تحت المنحنى على الفترة."),
    methods: [
      { id: "antiderivative", name: t("Antiderivative", "الدالة الأصلية"), difficulty: "intermediate", steps: [t("Integrate term by term: ∫(3x² + 1)dx = x³ + x.", "كامل حدًا حدًا: ∫(3س² + 1) دس = س³ + س."), t("Evaluate at 2: F(2) = 8 + 2 = 10.", "عوّض بالحد الأعلى 2: ق(2) = 8 + 2 = 10."), t("Evaluate at 0: F(0) = 0. Subtract: 10 − 0 = 10.", "عوّض بالحد الأدنى 0: ق(0) = 0. اطرح: 10 − 0 = 10.")] },
    ],
  },
  {
    id: "limit-factorization", categoryId: "calculus", difficulty: "intermediate",
    title: t("Evaluate a limit by factoring", "حساب نهاية بالتحليل"),
    question: t("Find lim[x→3] (x² − 9)/(x − 3).", "أوجد نهاية (س² − 9)/(س − 3) عندما س تقترب من 3."),
    givens: [t("Expression = (x² − 9)/(x − 3)", "التعبير = (س² − 9)/(س − 3)"), t("x approaches 3", "س تقترب من 3")],
    required: t("Find the limit, not the undefined value at x = 3.", "أوجد النهاية، وليس قيمة التعبير غير المعرفة عند س = 3."),
    formula: "x² − a² = (x − a)(x + a)",
    answer: t("6", "6"),
    explanation: t("The original expression is undefined at x=3, but its limit exists after simplifying for x≠3.", "التعبير الأصلي غير معرّف عند س=3، لكن نهايته موجودة بعد الاختصار عندما س لا تساوي 3."),
    methods: [
      { id: "factor-cancel", name: t("Factor and cancel", "التحليل والاختصار"), difficulty: "beginner", steps: [t("Factor the numerator: x² − 9 = (x − 3)(x + 3).", "حلّل البسط: س² − 9 = (س − 3)(س + 3)."), t("For x ≠ 3, cancel the common factor x − 3.", "عندما س لا تساوي 3، اختصر العامل المشترك س − 3."), t("The limit becomes 3 + 3 = 6.", "تصبح النهاية 3 + 3 = 6.")] },
      { id: "lhopital", name: t("L'Hôpital's rule", "قاعدة لوبيتال"), difficulty: "advanced", steps: [t("Direct substitution gives 0/0, an indeterminate form.", "التعويض المباشر يعطي 0/0، وهي صورة غير معينة."), t("Differentiate numerator and denominator: 2x/1.", "اشتق البسط والمقام: 2س/1."), t("Evaluate at x = 3: 2×3 = 6.", "عوّض بس = 3: 2×3 = 6.")] },
    ],
  },
  {
    id: "matrix-determinant", categoryId: "linear-algebra", difficulty: "beginner",
    title: t("Determinant of a 2×2 matrix", "محدد مصفوفة 2×2"),
    question: t("Find the determinant of [[3, 2], [5, 4]].", "أوجد محدد المصفوفة [[3, 2], [5, 4]]."),
    givens: [t("A = [[3, 2], [5, 4]]", "أ = [[3، 2]، [5، 4]]")],
    required: t("Calculate det(A).", "احسب محدد المصفوفة."),
    formula: "det([[a,b],[c,d]]) = ad − bc",
    answer: t("det(A) = 2", "محدد أ = 2"),
    explanation: t("A non-zero determinant means the 2×2 matrix is invertible.", "المحدد غير الصفري يعني أن المصفوفة 2×2 قابلة للعكس."),
    methods: [
      { id: "ad-bc", name: t("ad − bc formula", "قانون أ د − ب ج"), difficulty: "beginner", steps: [t("Multiply the main diagonal: 3×4 = 12.", "اضرب القطر الرئيسي: 3×4 = 12."), t("Multiply the opposite diagonal: 2×5 = 10.", "اضرب القطر الآخر: 2×5 = 10."), t("Subtract: 12 − 10 = 2.", "اطرح: 12 − 10 = 2.")] },
      { id: "cofactor-expansion", name: t("Cofactor expansion", "التوسع بالعوامل المرافقة"), difficulty: "intermediate", steps: [t("Expand along the first row: 3×det([4]) − 2×det([5]).", "وسّع على الصف الأول: 3×محدد [4] − 2×محدد [5]."), t("The 1×1 determinants are 4 and 5.", "محددات المصفوفات 1×1 هي 4 و5."), t("Compute 3×4 − 2×5 = 2.", "احسب 3×4 − 2×5 = 2.")] },
    ],
  },
  {
    id: "cramers-rule", categoryId: "linear-algebra", difficulty: "intermediate",
    title: t("Solve a system with Cramer's rule", "حل نظام بقاعدة كرامر"),
    question: t("Solve 2x + y = 5 and x − y = 1 using determinants.", "حل النظام 2س + ص = 5 و س − ص = 1 باستخدام المحددات."),
    givens: [t("2x + y = 5", "2س + ص = 5"), t("x − y = 1", "س − ص = 1")],
    required: t("Find x and y.", "أوجد س و ص."),
    formula: "x = Dₓ/D,  y = Dᵧ/D",
    answer: t("x = 2, y = 1", "س = 2، ص = 1"),
    explanation: t("Cramer's rule applies when the coefficient determinant D is non-zero.", "تنطبق قاعدة كرامر عندما يكون محدد المعاملات د غير صفري."),
    methods: [
      { id: "cramer", name: t("Cramer's rule", "قاعدة كرامر"), difficulty: "intermediate", steps: [t("D = |2 1; 1 −1| = −3.", "د = |2 1؛ 1 −1| = −3."), t("Dₓ = |5 1; 1 −1| = −6, so x = Dₓ/D = 2.", "دس = |5 1؛ 1 −1| = −6، إذن س = دس/د = 2."), t("Dᵧ = |2 5; 1 1| = −3, so y = Dᵧ/D = 1.", "دص = |2 5؛ 1 1| = −3، إذن ص = دص/د = 1.")] },
      { id: "elimination-check", name: t("Elimination check", "التحقق بالحذف"), difficulty: "beginner", steps: [t("Add the two equations to eliminate y: 3x = 6.", "اجمع المعادلتين لحذف ص: 3س = 6."), t("Solve x = 2.", "حل لتحصل على س = 2."), t("Substitute into x − y = 1: y = 1.", "عوّض في س − ص = 1 لتحصل على ص = 1.")] },
    ],
  },
  {
    id: "dice-sum-seven", categoryId: "probability", difficulty: "beginner",
    title: t("Probability of a sum of seven", "احتمال ظهور مجموع يساوي 7"),
    question: t("Two fair six-sided dice are rolled. What is the probability that their sum is 7?", "نرمي حجرَي نرد عادلين، لكل منهما ستة أوجه. ما احتمال أن يكون المجموع 7؟"),
    givens: [t("36 equally likely ordered outcomes", "36 ناتجًا مرتبًا متساوية الاحتمال")],
    required: t("Find P(sum = 7).", "أوجد احتمال أن يكون المجموع = 7."),
    formula: "P(E) = favourable outcomes / total outcomes",
    answer: t("6/36 = 1/6 ≈ 16.67%", "6/36 = 1/6 ≈ 16.67%"),
    explanation: t("Each die is fair and independent, so all 36 ordered pairs are equally likely.", "حجرَا النرد عادلان ومستقلان، لذلك النواتج المرتبة الـ36 متساوية الاحتمال."),
    methods: [
      { id: "enumerate-outcomes", name: t("List favourable outcomes", "حصر النواتج المناسبة"), difficulty: "beginner", steps: [t("The pairs that sum to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).", "الأزواج التي مجموعها 7 هي (1,6)، (2,5)، (3,4)، (4,3)، (5,2)، (6,1)."), t("There are 6 favourable outcomes out of 36.", "هناك 6 نواتج مناسبة من أصل 36."), t("Probability = 6/36 = 1/6.", "الاحتمال = 6/36 = 1/6.")] },
    ],
  },
  {
    id: "bayes-test", categoryId: "probability", difficulty: "advanced",
    title: t("Bayes' theorem and a positive test", "نظرية بايز ونتيجة اختبار إيجابية"),
    question: t("A condition affects 1% of people. A test detects it 99% of the time and has a 5% false-positive rate. Given a positive result, what is the probability the person has the condition?", "مرض يصيب 1% من الناس. يكتشف الاختبار المرض بنسبة 99%، ومعدل الإيجابية الخاطئة 5%. إذا كانت النتيجة إيجابية، فما احتمال أن يكون الشخص مصابًا؟"),
    givens: [t("P(D) = 0.01", "احتمال المرض = 0.01"), t("P(+|D) = 0.99", "احتمال الإيجابي عند وجود المرض = 0.99"), t("P(+|not D) = 0.05", "احتمال الإيجابي دون المرض = 0.05")],
    required: t("Find P(D|+).", "أوجد احتمال المرض بشرط أن النتيجة إيجابية."),
    formula: "P(D|+) = P(+|D)P(D) / P(+)",
    answer: t("≈ 16.67%", "≈ 16.67%"),
    explanation: t("A positive result is not the same as a 99% chance of disease. The low prevalence and false positives matter.", "النتيجة الإيجابية لا تعني أن احتمال المرض 99%. فانتشار المرض المنخفض والإيجابيات الخاطئة يؤثران في الاحتمال."),
    methods: [
      { id: "bayes-formula", name: t("Bayes' formula", "قانون بايز"), difficulty: "advanced", steps: [t("True-positive probability: 0.99×0.01 = 0.0099.", "احتمال الإيجابي الحقيقي: 0.99×0.01 = 0.0099."), t("False-positive probability: 0.05×0.99 = 0.0495.", "احتمال الإيجابي الخاطئ: 0.05×0.99 = 0.0495."), t("P(D|+) = 0.0099/(0.0099+0.0495) = 1/6 ≈ 16.67%.", "احتمال المرض بعد نتيجة إيجابية = 0.0099/(0.0099+0.0495) = 1/6 ≈ 16.67%.")] },
      { id: "natural-frequencies", name: t("Natural frequencies", "التكرارات الطبيعية"), difficulty: "intermediate", steps: [t("Imagine 10,000 people: about 100 have the condition.", "تخيّل 10,000 شخص: نحو 100 منهم مصابون."), t("About 99 of those 100 test positive; among 9,900 without the condition, 495 test falsely positive.", "نحو 99 من المصابين نتيجتهم إيجابية، ومن بين 9,900 غير مصاب هناك 495 إيجابيًا خاطئًا."), t("Among 594 positive results, 99 are true positives: 99/594 ≈ 16.67%.", "من بين 594 نتيجة إيجابية، هناك 99 إيجابية حقيقية: 99/594 ≈ 16.67%.")] },
    ],
  },
  {
    id: "arithmetic-mean", categoryId: "statistics", difficulty: "beginner",
    title: t("Arithmetic mean", "المتوسط الحسابي"),
    question: t("Find the mean of 4, 6, 8, 10 and 12.", "أوجد المتوسط الحسابي للأعداد 4 و6 و8 و10 و12."),
    givens: [t("Data = {4, 6, 8, 10, 12}", "البيانات = {4، 6، 8، 10، 12}")],
    required: t("Calculate the arithmetic mean.", "احسب المتوسط الحسابي."),
    formula: "mean = (Σxᵢ) / n",
    answer: t("8", "8"),
    explanation: t("The mean is the total of all observations divided by their count.", "المتوسط هو مجموع القيم مقسومًا على عددها."),
    methods: [
      { id: "direct-mean", name: t("Direct calculation", "الحساب المباشر"), difficulty: "beginner", steps: [t("Add the values: 4+6+8+10+12 = 40.", "اجمع القيم: 4+6+8+10+12 = 40."), t("Count the observations: n = 5.", "احسب عدد القيم: ن = 5."), t("Divide: 40/5 = 8.", "اقسم: 40/5 = 8.")] },
      { id: "deviation-mean", name: t("Deviation from a central value", "الانحراف عن قيمة مركزية"), difficulty: "intermediate", steps: [t("Choose 8 as a convenient centre.", "اختر 8 قيمة مركزية مناسبة."), t("The deviations are −4, −2, 0, 2, 4; their sum is 0.", "الانحرافات هي −4 و−2 و0 و2 و4 ومجموعها صفر."), t("A zero total deviation confirms the mean is 8.", "مجموع الانحرافات الصفري يؤكد أن المتوسط يساوي 8.")] },
    ],
  },
  {
    id: "sample-standard-deviation", categoryId: "statistics", difficulty: "intermediate",
    title: t("Sample standard deviation", "الانحراف المعياري لعينة"),
    question: t("Find the sample standard deviation of 2, 4, 6 and 8.", "أوجد الانحراف المعياري للعينة {2، 4، 6، 8}."),
    givens: [t("Sample = {2, 4, 6, 8}", "العينة = {2، 4، 6، 8}")],
    required: t("Calculate the sample standard deviation s.", "احسب الانحراف المعياري للعينة ع."),
    formula: "s = √(Σ(xᵢ − x̄)² / (n − 1))",
    answer: t("s = √(20/3) ≈ 2.582", "ع = √(20/3) ≈ 2.582"),
    explanation: t("Because these values are treated as a sample, the denominator is n−1, not n.", "لأن القيم تُعامل كعينة، فالمقام هو ن−1 وليس ن."),
    methods: [
      { id: "sample-std-formula", name: t("Sample variance formula", "قانون تباين العينة"), difficulty: "intermediate", steps: [t("Mean = (2+4+6+8)/4 = 5.", "المتوسط = (2+4+6+8)/4 = 5."), t("Squared deviations: 9, 1, 1, 9; their sum is 20.", "مربعات الانحرافات: 9 و1 و1 و9؛ ومجموعها 20."), t("Sample variance = 20/(4−1) = 20/3, so s = √(20/3) ≈ 2.582.", "تباين العينة = 20/(4−1) = 20/3، إذن ع = √(20/3) ≈ 2.582.")] },
    ],
  },
  {
    id: "combinations", categoryId: "discrete-math", difficulty: "beginner",
    title: t("Combinations: choose 3 from 8", "التوافيق: اختيار 3 من 8"),
    question: t("How many different groups of 3 can be selected from 8 people if order does not matter?", "كم مجموعة مختلفة من 3 أشخاص يمكن اختيارها من 8 أشخاص إذا كان الترتيب لا يهم؟"),
    givens: [t("n = 8, r = 3", "ن = 8، ر = 3")],
    required: t("Find 8 choose 3.", "أوجد عدد طرق اختيار 3 من 8."),
    formula: "C(n,r) = n! / (r!(n−r)!)",
    answer: t("56 groups", "56 مجموعة"),
    explanation: t("Combinations are used when selecting a group and different orders represent the same selection.", "تُستخدم التوافيق عند اختيار مجموعة، بحيث لا تمثل الترتيبات المختلفة اختيارات مختلفة."),
    methods: [
      { id: "combination-formula", name: t("Combination formula", "قانون التوافيق"), difficulty: "beginner", steps: [t("Substitute: C(8,3) = 8!/(3!5!).", "عوّض: ق(8،3) = 8!/(3!5!)."), t("Cancel 5!: (8×7×6)/(3×2×1).", "اختصر 5!: (8×7×6)/(3×2×1)."), t("Calculate: 336/6 = 56.", "احسب: 336/6 = 56.")] },
      { id: "permutations-divide", name: t("Permutations divided by internal orders", "التباديل مع حذف ترتيب المجموعة"), difficulty: "intermediate", steps: [t("Ordered selections: 8×7×6 = 336.", "الاختيارات المرتبة: 8×7×6 = 336."), t("Each group of 3 is counted 3! = 6 times.", "تُحسب كل مجموعة من 3 أشخاص عدد 3! = 6 مرات."), t("Divide: 336/6 = 56 distinct groups.", "اقسم: 336/6 = 56 مجموعة مختلفة.")] },
    ],
  },
  {
    id: "compound-interest", categoryId: "financial-math", difficulty: "intermediate",
    title: t("Compound interest", "الفائدة المركبة"),
    question: t("Invest 1,000 at 5% annual interest compounded once per year for 3 years. Find the final balance.", "استثمر 1,000 بفائدة سنوية 5% تُركّب مرة سنويًا لمدة 3 سنوات. أوجد الرصيد النهائي."),
    givens: [t("Principal P = 1,000", "رأس المال = 1,000"), t("Annual rate r = 0.05", "معدل الفائدة السنوي = 0.05"), t("Time t = 3 years", "المدة = 3 سنوات")],
    required: t("Find the future value A.", "أوجد القيمة المستقبلية أ."),
    formula: "A = P(1 + r)ᵗ",
    answer: t("A = 1,157.625 ≈ 1,157.63", "أ = 1,157.625 ≈ 1,157.63"),
    explanation: t("Interest is added to the balance each period, so later interest is earned on earlier interest too.", "تُضاف الفائدة إلى الرصيد في كل فترة، لذلك تُحسب الفوائد اللاحقة على الفوائد السابقة أيضًا."),
    methods: [
      { id: "compound-formula", name: t("Compound interest formula", "قانون الفائدة المركبة"), difficulty: "intermediate", steps: [t("Substitute: A = 1000(1.05)³.", "عوّض: أ = 1000(1.05)³."), t("Calculate 1.05³ = 1.157625.", "احسب 1.05³ = 1.157625."), t("Multiply by 1,000: A = 1,157.625.", "اضرب في 1,000: أ = 1,157.625.")] },
      { id: "year-by-year", name: t("Year-by-year growth", "الحساب سنة بسنة"), difficulty: "beginner", steps: [t("After year 1: 1,000×1.05 = 1,050.", "بعد السنة الأولى: 1,000×1.05 = 1,050."), t("After year 2: 1,050×1.05 = 1,102.50.", "بعد السنة الثانية: 1,050×1.05 = 1,102.50."), t("After year 3: 1,102.50×1.05 = 1,157.625.", "بعد السنة الثالثة: 1,102.50×1.05 = 1,157.625.")] },
    ],
  },
  {
    id: "simple-interest", categoryId: "financial-math", difficulty: "beginner",
    title: t("Simple interest", "الفائدة البسيطة"),
    question: t("Find the simple interest and final amount on 1,000 at 6% per year for 2 years.", "أوجد الفائدة البسيطة والمبلغ النهائي لرأس مال 1,000 بمعدل 6% سنويًا لمدة سنتين."),
    givens: [t("P = 1,000, r = 0.06, t = 2", "رأس المال = 1,000، المعدل = 0.06، الزمن = 2")],
    required: t("Find interest I and total A.", "أوجد الفائدة ف والمبلغ الكلي أ."),
    formula: "I = Prt,  A = P + I",
    answer: t("Interest = 120; final amount = 1,120", "الفائدة = 120؛ المبلغ النهائي = 1,120"),
    explanation: t("Simple interest is calculated only on the original principal.", "تُحسب الفائدة البسيطة على رأس المال الأصلي فقط."),
    methods: [
      { id: "simple-interest-formula", name: t("Formula method", "استخدام القانون"), difficulty: "beginner", steps: [t("I = 1,000×0.06×2 = 120.", "ف = 1,000×0.06×2 = 120."), t("Add interest to principal: A = 1,000 + 120.", "أضف الفائدة إلى رأس المال: أ = 1,000 + 120."), t("The final amount is 1,120.", "المبلغ النهائي هو 1,120.")] },
    ],
  },
  {
    id: "ohms-law", categoryId: "engineering", difficulty: "beginner",
    title: t("Ohm's law: calculate voltage", "قانون أوم: حساب الجهد"),
    question: t("A resistor of 12 Ω carries a current of 2 A. Find the voltage across it.", "يمر تيار شدته 2 أمبير في مقاومة 12 أوم. أوجد فرق الجهد عليها."),
    givens: [t("Resistance R = 12 Ω", "المقاومة = 12 أوم"), t("Current I = 2 A", "التيار = 2 أمبير")],
    required: t("Find voltage V.", "أوجد الجهد ف."),
    formula: "V = I × R",
    answer: t("24 V", "24 فولت"),
    explanation: t("For an ohmic component at constant physical conditions, voltage equals current multiplied by resistance.", "في العنصر الأومي وتحت ظروف فيزيائية ثابتة، يساوي الجهد شدة التيار مضروبة في المقاومة."),
    methods: [
      { id: "ohms-law-direct", name: t("Ohm's law", "قانون أوم"), difficulty: "beginner", steps: [t("Write V = IR.", "اكتب: ف = ت × م."), t("Substitute I = 2 and R = 12.", "عوّض بالتيار 2 والمقاومة 12."), t("V = 2×12 = 24 volts.", "ف = 2×12 = 24 فولت.")] },
    ],
  },
  {
    id: "kinematics", categoryId: "engineering", difficulty: "intermediate",
    title: t("Uniform acceleration", "الحركة بعجلة منتظمة"),
    question: t("An object starts at 5 m/s and accelerates at 2 m/s² for 4 s. Find its final velocity and displacement.", "جسم سرعته الابتدائية 5 م/ث ويتحرك بعجلة 2 م/ث² لمدة 4 ثوانٍ. أوجد السرعة النهائية والإزاحة."),
    givens: [t("u = 5 m/s", "السرعة الابتدائية = 5 م/ث"), t("a = 2 m/s²", "العجلة = 2 م/ث²"), t("t = 4 s", "الزمن = 4 ث")],
    required: t("Find v and s.", "أوجد السرعة النهائية ف والإزاحة إ."),
    formula: "v = u + at,  s = ut + ½at²",
    answer: t("v = 13 m/s; s = 36 m", "السرعة النهائية = 13 م/ث؛ الإزاحة = 36 م"),
    explanation: t("These equations assume constant acceleration along a straight line.", "تفترض هذه المعادلات أن العجلة ثابتة وعلى خط مستقيم."),
    methods: [
      { id: "kinematics-equations", name: t("Kinematics equations", "معادلات الحركة"), difficulty: "beginner", steps: [t("Final velocity: v = 5 + 2×4 = 13 m/s.", "السرعة النهائية: ف = 5 + 2×4 = 13 م/ث."), t("Displacement: s = 5×4 + ½×2×4².", "الإزاحة: إ = 5×4 + ½×2×4²."), t("s = 20 + 16 = 36 m.", "إ = 20 + 16 = 36 م.")] },
    ],
  },
  {
    id: "complex-multiplication", categoryId: "complex", difficulty: "intermediate",
    title: t("Multiply complex numbers", "ضرب الأعداد المركبة"),
    question: t("Calculate (3 + 2i)(1 − i).", "احسب (3 + 2ت)(1 − ت)."),
    givens: [t("z₁ = 3 + 2i", "ع₁ = 3 + 2ت"), t("z₂ = 1 − i", "ع₂ = 1 − ت"), t("i² = −1", "ت² = −1")],
    required: t("Find the product in a + bi form.", "أوجد الناتج في الصورة أ + ب ت."),
    formula: "i² = −1",
    answer: t("5 − i", "5 − ت"),
    explanation: t("Treat i as an algebraic symbol, then replace i² with −1.", "تعامل مع ت كرمز جبري، ثم استبدل ت² بالقيمة −1."),
    methods: [
      { id: "distribute", name: t("Distributive expansion", "فك الأقواس بالتوزيع"), difficulty: "beginner", steps: [t("Expand: 3 − 3i + 2i − 2i².", "فك الأقواس: 3 − 3ت + 2ت − 2ت²."), t("Use i² = −1: −2i² = +2.", "استخدم ت² = −1، إذن −2ت² = +2."), t("Combine real and imaginary parts: 5 − i.", "اجمع الجزأين الحقيقي والتخيلي: 5 − ت.")] },
    ],
  },
  {
    id: "exponential-differential-equation", categoryId: "differential-equations", difficulty: "advanced",
    title: t("Solve a separable differential equation", "حل معادلة تفاضلية قابلة للفصل"),
    question: t("Solve dy/dx = 3y with initial condition y(0) = 2.", "حل المعادلة التفاضلية دص/دس = 3ص مع الشرط الابتدائي ص(0) = 2."),
    givens: [t("dy/dx = 3y", "دص/دس = 3ص"), t("y(0) = 2", "ص(0) = 2")],
    required: t("Find y as a function of x.", "أوجد ص بدلالة س."),
    formula: "dy/y = 3 dx  ⇒  y = Ce³ˣ",
    answer: t("y(x) = 2e³ˣ", "ص(س) = 2e³ˣ"),
    explanation: t("The derivative is proportional to the function, which produces exponential growth for a positive coefficient.", "المشتقة تتناسب مع الدالة، وهذا ينتج نموًا أسيًا عندما يكون المعامل موجبًا."),
    methods: [
      { id: "separation", name: t("Separation of variables", "فصل المتغيرات"), difficulty: "advanced", steps: [t("Separate variables: dy/y = 3 dx.", "افصل المتغيرات: دص/ص = 3 دس."), t("Integrate: ln|y| = 3x + C, so y = Ae³ˣ.", "كامل الطرفين: ln|ص| = 3س + ث، ومنه ص = أ هـ^(3س)."), t("Use y(0)=2: A=2, giving y=2e³ˣ.", "استخدم ص(0)=2 لتحصل على أ=2، إذن ص=2هـ^(3س).")] },
    ],
  },
  {
    id: "rectangle-optimization", categoryId: "optimization", difficulty: "advanced",
    title: t("Maximum area with a fixed perimeter", "أكبر مساحة لمحيط ثابت"),
    question: t("A rectangle has a perimeter of 40 m. What dimensions give the maximum area?", "مستطيل محيطه 40 مترًا. ما أبعاده التي تعطي أكبر مساحة؟"),
    givens: [t("Perimeter P = 40 m", "المحيط = 40 م")],
    required: t("Find the dimensions and maximum area.", "أوجد البعدين وأكبر مساحة."),
    formula: "2x + 2y = 40,  A(x) = x(20 − x)",
    answer: t("10 m × 10 m; maximum area = 100 m²", "10 م × 10 م؛ أكبر مساحة = 100 م²"),
    explanation: t("Among all rectangles with a fixed perimeter, the square has the greatest area.", "من بين جميع المستطيلات ذات المحيط الثابت، يحقق المربع أكبر مساحة."),
    methods: [
      { id: "calculus-optimization", name: t("Differentiation", "التفاضل"), difficulty: "advanced", steps: [t("Let the sides be x and y. From the perimeter, y = 20 − x.", "افترض أن الضلعين س وص. من المحيط نحصل على ص = 20 − س."), t("Area A(x) = x(20−x) = 20x − x².", "المساحة م(س) = س(20−س) = 20س − س²."), t("Set A′(x) = 20 − 2x = 0, so x = 10 and y = 10; A = 100 m².", "اجعل م′(س) = 20 − 2س = 0، فنحصل على س=10 وص=10، والمساحة=100 م².")] },
      { id: "symmetry", name: t("Symmetry / AM-GM", "التناظر أو الوسط الحسابي والهندسي"), difficulty: "intermediate", steps: [t("The side lengths have a fixed sum: x + y = 20.", "مجموع الضلعين ثابت: س + ص = 20."), t("For a fixed sum, the product xy is maximized when x = y.", "عند ثبات المجموع، يكون حاصل الضرب س ص أكبر ما يمكن عندما س = ص."), t("Thus x = y = 10 and area = 100 m².", "إذن س = ص = 10 والمساحة = 100 م².")] },
    ],
  },
];

export const difficultyLabels: Record<Difficulty, Localized> = {
  beginner: t("Beginner", "مبتدئ"),
  intermediate: t("Intermediate", "متوسط"),
  advanced: t("Advanced", "متقدم"),
};
