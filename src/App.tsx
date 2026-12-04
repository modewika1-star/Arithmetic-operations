import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Atom,
  Banknote,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  GraduationCap,
  Grid2X2,
  Hash,
  Languages,
  Lightbulb,
  Menu,
  Moon,
  Ruler,
  Search,
  Shapes,
  Sigma,
  Sun,
  Target,
  TrendingUp,
  Triangle,
  X,
  Zap,
} from "lucide-react";
import {
  mathCategories,
  mathProblems,
  type Difficulty,
  type Locale,
  type Localized,
  type MathProblem,
} from "./data/math-problems";
import {
  solveLinearEquation,
  solveQuadraticEquation,
  type EquationSolution,
} from "./lib/math/equation-solver";
import "./App.css";

type View = "home" | "library" | "calculator" | "practice" | "saved";
type CalcMode = "expression" | "linear" | "quadratic";
type Theme = "dark" | "light";

const ui = {
  en: {
    tagline: "A clearer way to think in numbers",
    home: "Overview",
    library: "Problem library",
    calculator: "Math tools",
    practice: "Practice",
    saved: "Saved problems",
    workspace: "WORKSPACE",
    topics: "TOPICS",
    allTopics: "All topics",
    heroEyebrow: "YOUR MATHEMATICS COMPANION",
    heroTitle: "Make sense of the\nmath behind everything.",
    heroDescription: "Explore concepts, follow worked solutions, compare methods, and build confidence one problem at a time.",
    exploreLibrary: "Explore the library",
    openCalculator: "Open math tools",
    curatedProblems: "Curated examples",
    subjectAreas: "Subject areas",
    workedMethods: "Worked methods",
    learningPaths: "Learning paths",
    browseBySubject: "Explore by subject",
    browseDescription: "Move from foundational arithmetic to the mathematics used in science and engineering.",
    featuredProblems: "Pick up where curiosity leads",
    featuredDescription: "A small selection from the problem library, each with a complete worked solution.",
    viewAll: "View all problems",
    searchPlaceholder: "Search a topic, formula, or problem...",
    searchResults: "Search results",
    filterAll: "All",
    filterSaved: "Saved",
    noResults: "No problems found",
    noResultsDescription: "Try another keyword or clear the selected topic filter.",
    problemLibrary: "Problem library",
    libraryDescription: "Browse worked examples across the major branches of mathematics.",
    results: "problems",
    question: "Problem",
    given: "Given",
    find: "Find",
    formula: "Key formula",
    solution: "Worked solutions",
    finalAnswer: "Final answer",
    whyItWorks: "Why this works",
    method: "Method",
    easy: "Beginner",
    medium: "Intermediate",
    hard: "Advanced",
    multipleMethods: "alternative methods",
    save: "Save",
    removeSaved: "Remove from saved",
    close: "Close",
    mathTools: "Math tools",
    toolsDescription: "Evaluate expressions or solve common linear and quadratic equations.",
    expression: "Expression",
    linearEquation: "Linear equation",
    quadraticEquation: "Quadratic equation",
    expressionHint: "Try: (18 * 250) / 100",
    calculate: "Calculate",
    solve: "Solve equation",
    result: "Result",
    calculationError: "That expression could not be evaluated. Check the numbers and operators, then try again.",
    equationForm: "Enter the coefficients for the equation",
    linearForm: "ax + b = c",
    quadraticForm: "ax² + bx + c = 0",
    coefficientA: "Coefficient a",
    coefficientB: "Coefficient b",
    coefficientC: "Coefficient c",
    solutionSteps: "Solution steps",
    alternativeSolution: "Alternative solution",
    practiceTitle: "Practice makes patterns visible.",
    practiceDescription: "Check your understanding with short questions drawn from core mathematical ideas.",
    questionCount: "Question",
    of: "of",
    chooseAnswer: "Choose an answer",
    checkAnswer: "Check answer",
    nextQuestion: "Next question",
    correct: "Correct. Nicely reasoned.",
    incorrect: "Not quite. Review the explanation and try the next one.",
    quizComplete: "Practice complete",
    score: "Your score",
    tryAgain: "Try again",
    explanation: "Explanation",
    savedTitle: "Your saved problems",
    savedDescription: "Keep useful examples close and return to them whenever you need.",
    emptySaved: "No saved problems yet",
    emptySavedDescription: "Save a problem from the library and it will appear here.",
    startExploring: "Start exploring",
    difficulty: "Difficulty",
    topic: "Subject",
    signInFree: "No account needed",
    footerNote: "A growing reference for learning, reasoning and problem solving.",
    builtWith: "Created by",
    madeIn: "Made in 2026",
    allRights: "All Rights Reserved",
    calculatorNote: "This calculator supports arithmetic expressions with +, −, ×, ÷, %, powers and parentheses.",
    equationNote: "The solver checks special cases, reports real or complex roots, and shows a second method when one is available.",
    libraryNote: "This is a growing, curated collection rather than a claim to contain every mathematical problem ever written.",
    popular: "Popular starting points",
    levelUp: "Understand the method, not just the answer.",
  },
  ar: {
    tagline: "طريقة أوضح للتفكير بالأرقام",
    home: "الرئيسية",
    library: "مكتبة المسائل",
    calculator: "الأدوات الرياضية",
    practice: "التدريب",
    saved: "المسائل المحفوظة",
    workspace: "مساحة العمل",
    topics: "الفروع",
    allTopics: "كل الفروع",
    heroEyebrow: "رفيقك في عالم الرياضيات",
    heroTitle: "افهم الرياضيات\nاللي بتحرك كل حاجة.",
    heroDescription: "استكشف المفاهيم، واتبع حلولًا خطوة بخطوة، وقارن بين الطرق المختلفة، وابنِ فهمك مسألة وراء مسألة.",
    exploreLibrary: "استكشف مكتبة المسائل",
    openCalculator: "افتح الأدوات الرياضية",
    curatedProblems: "مسائل مشروحة",
    subjectAreas: "فروع رياضية",
    workedMethods: "طرق حل",
    learningPaths: "مسارات تعلم",
    browseBySubject: "استكشف حسب الفرع",
    browseDescription: "ابدأ من أساسيات الحساب ووصل إلى الرياضيات المستخدمة في العلوم والهندسة.",
    featuredProblems: "ابدأ من السؤال اللي يثير فضولك",
    featuredDescription: "مجموعة مختارة من المكتبة، وكل مسألة معها حل مشروح.",
    viewAll: "عرض كل المسائل",
    searchPlaceholder: "ابحث عن فرع أو قانون أو مسألة...",
    searchResults: "نتائج البحث",
    filterAll: "الكل",
    filterSaved: "المحفوظ",
    noResults: "مفيش مسائل مطابقة",
    noResultsDescription: "جرّب كلمة مختلفة أو امسح فلتر الفرع المحدد.",
    problemLibrary: "مكتبة المسائل",
    libraryDescription: "تصفّح مسائل محلولة من أهم فروع الرياضيات.",
    results: "مسألة",
    question: "المسألة",
    given: "المعطيات",
    find: "المطلوب",
    formula: "القانون المستخدم",
    solution: "طرق الحل",
    finalAnswer: "الحل النهائي",
    whyItWorks: "فكرة الحل",
    method: "الطريقة",
    easy: "سهل",
    medium: "متوسط",
    hard: "صعب",
    multipleMethods: "طرق بديلة",
    save: "احفظ",
    removeSaved: "إزالة من المحفوظات",
    close: "إغلاق",
    mathTools: "الأدوات الرياضية",
    toolsDescription: "احسب التعبيرات الرياضية أو حل المعادلات الخطية والتربيعية.",
    expression: "تعبير حسابي",
    linearEquation: "معادلة خطية",
    quadraticEquation: "معادلة تربيعية",
    expressionHint: "مثال: (18 * 250) / 100",
    calculate: "احسب",
    solve: "حل المعادلة",
    result: "الناتج",
    calculationError: "مش قادر أحسب التعبير ده. راجع الأرقام والعمليات وحاول مرة تانية.",
    equationForm: "أدخل معاملات المعادلة",
    linearForm: "أ س + ب = ج",
    quadraticForm: "أ س² + ب س + ج = 0",
    coefficientA: "المعامل أ",
    coefficientB: "المعامل ب",
    coefficientC: "المعامل ج",
    solutionSteps: "خطوات الحل",
    alternativeSolution: "طريقة حل بديلة",
    practiceTitle: "بالتدريب، الأنماط بتظهر.",
    practiceDescription: "اختبر فهمك بأسئلة قصيرة مستوحاة من أفكار رياضية أساسية.",
    questionCount: "السؤال",
    of: "من",
    chooseAnswer: "اختر إجابة",
    checkAnswer: "تحقق من الإجابة",
    nextQuestion: "السؤال التالي",
    correct: "إجابة صحيحة. تفكير ممتاز.",
    incorrect: "مش بالضبط. راجع التفسير وانتقل للسؤال التالي.",
    quizComplete: "انتهى التدريب",
    score: "نتيجتك",
    tryAgain: "ابدأ من جديد",
    explanation: "التفسير",
    savedTitle: "المسائل المحفوظة",
    savedDescription: "احتفظ بالمسائل المهمة وارجع لها وقت ما تحتاج.",
    emptySaved: "لسه مفيش مسائل محفوظة",
    emptySavedDescription: "احفظ أي مسألة من المكتبة وهتظهر هنا.",
    startExploring: "ابدأ الاستكشاف",
    difficulty: "الصعوبة",
    topic: "الفرع",
    signInFree: "من غير تسجيل",
    footerNote: "مرجع متنامٍ للتعلم والتفكير وحل المسائل.",
    builtWith: "صنع بواسطة",
    madeIn: "صنع في 2026",
    allRights: "جميع الحقوق محفوظة",
    calculatorNote: "الحاسبة تدعم العمليات + و− و× و÷ والنسبة المئوية والأسس والأقواس.",
    equationNote: "المحلّل يتعامل مع الحالات الخاصة، ويميّز الجذور الحقيقية والمركبة، ويعرض طريقة ثانية عندما تكون متاحة.",
    libraryNote: "دي مكتبة منتقاة وقابلة للنمو، مش ادعاء إنها تحتوي كل مسألة رياضية ممكنة.",
    popular: "بدايات مقترحة",
    levelUp: "افهم طريقة الحل، مش النتيجة بس.",
  },
} as const;

const iconForTopic: Record<string, typeof Calculator> = {
  arithmetic: Calculator,
  "number-theory": Hash,
  algebra: Sigma,
  geometry: Shapes,
  trigonometry: Triangle,
  calculus: TrendingUp,
  "linear-algebra": Grid2X2,
  probability: CircleHelp,
  statistics: Activity,
  "discrete-math": Atom,
  "financial-math": Banknote,
  engineering: Ruler,
  complex: Zap,
  "differential-equations": Activity,
  optimization: Target,
};

const practiceQuestions = [
  {
    question: { en: "What is 18% of 250?", ar: "كم تساوي 18% من 250؟" },
    options: ["40", "45", "50", "55"],
    correct: 1,
    explanation: { en: "18% = 0.18, and 250 × 0.18 = 45.", ar: "18% = 0.18، و250 × 0.18 = 45." },
  },
  {
    question: { en: "Solve 3x + 7 = 25.", ar: "حل المعادلة 3س + 7 = 25." },
    options: ["5", "6", "7", "8"],
    correct: 1,
    explanation: { en: "Subtract 7 to get 3x = 18, then divide by 3. So x = 6.", ar: "اطرح 7 لتحصل على 3س = 18، ثم اقسم على 3. إذن س = 6." },
  },
  {
    question: { en: "What is the derivative of x³?", ar: "ما مشتقة س³؟" },
    options: ["x²", "2x", "3x²", "3x"],
    correct: 2,
    explanation: { en: "By the power rule, d(xⁿ)/dx = n·xⁿ⁻¹, so the derivative is 3x².", ar: "حسب قاعدة القوة، مشتقة سⁿ هي ن س^(ن−1)، لذلك المشتقة 3س²." },
  },
  {
    question: { en: "Find the determinant of [[3, 2], [5, 4]].", ar: "أوجد محدد المصفوفة [[3، 2]، [5، 4]]." },
    options: ["−2", "0", "2", "12"],
    correct: 2,
    explanation: { en: "For a 2×2 matrix, the determinant is ad − bc = 3×4 − 2×5 = 2.", ar: "محدد مصفوفة 2×2 يساوي أ د − ب ج = 3×4 − 2×5 = 2." },
  },
];

function textOf(value: Localized, locale: Locale): string {
  return value[locale];
}

function levelText(level: Difficulty, locale: Locale): string {
  const labels = ui[locale];
  return level === "beginner" ? labels.easy : level === "intermediate" ? labels.medium : labels.hard;
}

function getCategory(id: string) {
  return mathCategories.find((category) => category.id === id) ?? mathCategories[0];
}

function ProblemCard({
  problem,
  locale,
  saved,
  onOpen,
  onToggleSaved,
}: {
  problem: MathProblem;
  locale: Locale;
  saved: boolean;
  onOpen: () => void;
  onToggleSaved: () => void;
}) {
  const category = getCategory(problem.categoryId);
  const TopicIcon = iconForTopic[problem.categoryId] ?? Sigma;
  const c = ui[locale];

  return (
    <article className="problem-card">
      <div className="problem-card-top">
        <span className="topic-label"><TopicIcon size={14} />{textOf(category.name, locale)}</span>
        <button className={"icon-button save-button" + (saved ? " is-saved" : "")} type="button" onClick={onToggleSaved} aria-label={saved ? c.removeSaved : c.save}>
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <button className="problem-card-main" type="button" onClick={onOpen}>
        <h3>{textOf(problem.title, locale)}</h3>
        <p>{textOf(problem.question, locale)}</p>
        <div className="formula-preview" dir="ltr">{problem.formula}</div>
      </button>
      <div className="problem-card-bottom">
        <span className={"difficulty-tag " + problem.difficulty}>{levelText(problem.difficulty, locale)}</span>
        <span className="method-count">{problem.methods.length} {c.multipleMethods}</span>
        <button className="text-link" type="button" onClick={onOpen}>{c.solution}<ChevronRight size={15} /></button>
      </div>
    </article>
  );
}

function ProblemDetail({
  problem,
  locale,
  saved,
  onClose,
  onToggleSaved,
}: {
  problem: MathProblem;
  locale: Locale;
  saved: boolean;
  onClose: () => void;
  onToggleSaved: () => void;
}) {
  const c = ui[locale];
  const category = getCategory(problem.categoryId);
  const TopicIcon = iconForTopic[problem.categoryId] ?? Sigma;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <article className="problem-dialog" role="dialog" aria-modal="true" aria-labelledby="problem-dialog-title" onClick={(event) => event.stopPropagation()}>
        <div className="dialog-topbar">
          <span className="topic-label"><TopicIcon size={15} />{textOf(category.name, locale)}</span>
          <div className="dialog-actions">
            <button className={"icon-button save-button" + (saved ? " is-saved" : "")} type="button" onClick={onToggleSaved} aria-label={saved ? c.removeSaved : c.save}>
              <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
            </button>
            <button className="icon-button" type="button" onClick={onClose} aria-label={c.close}><X size={19} /></button>
          </div>
        </div>
        <div className="dialog-heading">
          <span className={"difficulty-tag " + problem.difficulty}>{levelText(problem.difficulty, locale)}</span>
          <h2 id="problem-dialog-title">{textOf(problem.title, locale)}</h2>
          <p>{textOf(problem.question, locale)}</p>
        </div>
        <div className="problem-context-grid">
          <section className="context-panel">
            <span className="panel-kicker">{c.given}</span>
            <ul>{problem.givens.map((item, index) => <li key={index}>{textOf(item, locale)}</li>)}</ul>
          </section>
          <section className="context-panel">
            <span className="panel-kicker">{c.find}</span>
            <p>{textOf(problem.required, locale)}</p>
          </section>
        </div>
        <section className="formula-panel">
          <span className="panel-kicker">{c.formula}</span>
          <div className="formula-large" dir="ltr">{problem.formula}</div>
        </section>
        <section className="methods-section">
          <div className="section-title-row">
            <div>
              <span className="panel-kicker">{c.solution}</span>
              <h3>{c.levelUp}</h3>
            </div>
            <span className="methods-badge">{problem.methods.length} {c.multipleMethods}</span>
          </div>
          {problem.methods.map((method, methodIndex) => (
            <article className="method-panel" key={method.id}>
              <div className="method-heading">
                <div className="method-number">{String(methodIndex + 1).padStart(2, "0")}</div>
                <div className="method-name">
                  <h4>{textOf(method.name, locale)}</h4>
                  <span className={"difficulty-tag " + method.difficulty}>{levelText(method.difficulty, locale)}</span>
                </div>
              </div>
              <ol className="solution-steps">
                {method.steps.map((step, index) => <li key={index}><span>{index + 1}</span><p>{textOf(step, locale)}</p></li>)}
              </ol>
            </article>
          ))}
        </section>
        <section className="answer-panel">
          <div className="answer-icon"><CheckCircle2 size={20} /></div>
          <div>
            <span className="panel-kicker">{c.finalAnswer}</span>
            <strong dir="auto">{textOf(problem.answer, locale)}</strong>
          </div>
        </section>
        <section className="explanation-panel">
          <Lightbulb size={18} />
          <div><strong>{c.whyItWorks}</strong><p>{textOf(problem.explanation, locale)}</p></div>
        </section>
        <div className="dialog-footer"><span>{c.topic}: {textOf(category.name, locale)}</span><button className="secondary-button" type="button" onClick={onClose}>{c.close}</button></div>
      </article>
    </div>
  );
}

function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      return window.localStorage.getItem("mathverse-locale") === "en" ? "en" : "ar";
    } catch {
      return "en";
    }
  });
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return window.localStorage.getItem("mathverse-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [view, setView] = useState<View>("home");
  const [topicFilter, setTopicFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedProblem, setSelectedProblem] = useState<MathProblem | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = window.localStorage.getItem("mathverse-saved");
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [calcMode, setCalcMode] = useState<CalcMode>("expression");
  const [expression, setExpression] = useState("18 * 250 / 100");
  const [calcResult, setCalcResult] = useState<string | null>(null);
  const [calcError, setCalcError] = useState(false);
  const [linearCoefficients, setLinearCoefficients] = useState({ a: "3", b: "7", c: "25" });
  const [quadraticCoefficients, setQuadraticCoefficients] = useState({ a: "1", b: "-5", c: "6" });
  const [equationResult, setEquationResult] = useState<EquationSolution | null>(null);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [practiceAnswer, setPracticeAnswer] = useState<number | null>(null);
  const [practiceChecked, setPracticeChecked] = useState(false);
  const [practiceScore, setPracticeScore] = useState(0);
  const [practiceFinished, setPracticeFinished] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const c = ui[locale];
  const isRTL = locale === "ar";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("mathverse-locale", locale);
      window.localStorage.setItem("mathverse-theme", theme);
      window.localStorage.setItem("mathverse-saved", JSON.stringify(savedIds));
    } catch {
      // The app remains usable when browser storage is unavailable.
    }
  }, [locale, isRTL, theme, savedIds]);

  useEffect(() => {
    if (!selectedProblem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProblem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProblem]);

  const savedProblems = useMemo(
    () => mathProblems.filter((problem) => savedIds.includes(problem.id)),
    [savedIds],
  );

  const visibleProblems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return mathProblems.filter((problem) => {
      const matchesTopic = topicFilter === "all" || problem.categoryId === topicFilter;
      const matchesSaved = view !== "saved" || savedIds.includes(problem.id);
      const category = getCategory(problem.categoryId);
      const searchable = [
        textOf(problem.title, locale),
        textOf(problem.question, locale),
        textOf(category.name, locale),
        textOf(problem.explanation, locale),
        problem.formula,
      ].join(" ").toLocaleLowerCase();
      return matchesTopic && matchesSaved && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [locale, query, savedIds, topicFilter, view]);

  function navigate(nextView: View) {
    setView(nextView);
    setMobileMenuOpen(false);
    setSelectedProblem(null);
    if (nextView === "saved") setTopicFilter("all");
  }

  function toggleSaved(problemId: string) {
    setSavedIds((current) =>
      current.includes(problemId) ? current.filter((id) => id !== problemId) : [...current, problemId],
    );
  }

  async function runExpression() {
    try {
      const { evaluateArithmetic } = await import("./lib/math/arithmetic-engine");
      const value = evaluateArithmetic(expression);
      setCalcResult(new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US", { maximumFractionDigits: 10 }).format(value));
      setCalcError(false);
    } catch {
      setCalcResult(null);
      setCalcError(true);
    }
  }

  function runEquation() {
    const values = calcMode === "linear" ? linearCoefficients : quadraticCoefficients;
    const coefficients = [values.a, values.b, values.c].map((value) => Number(value));
    if (Object.values(values).some((value) => value.trim() === "") || !coefficients.every(Number.isFinite)) {
      setEquationResult(null);
      setCalcError(true);
      return;
    }
    try {
      setEquationResult(calcMode === "linear"
        ? solveLinearEquation(coefficients[0], coefficients[1], coefficients[2])
        : solveQuadraticEquation(coefficients[0], coefficients[1], coefficients[2]));
      setCalcError(false);
    } catch {
      setEquationResult(null);
      setCalcError(true);
    }
  }

  function startPracticeOver() {
    setPracticeIndex(0);
    setPracticeAnswer(null);
    setPracticeChecked(false);
    setPracticeScore(0);
    setPracticeFinished(false);
  }

  function checkPracticeAnswer() {
    if (practiceAnswer === null || practiceChecked) return;
    if (practiceAnswer === practiceQuestions[practiceIndex].correct) {
      setPracticeScore((score) => score + 1);
    }
    setPracticeChecked(true);
  }

  function nextPracticeQuestion() {
    if (practiceIndex === practiceQuestions.length - 1) {
      setPracticeFinished(true);
      return;
    }
    setPracticeIndex((index) => index + 1);
    setPracticeAnswer(null);
    setPracticeChecked(false);
  }

  const navigationItems = [
    { id: "home" as const, label: c.home, icon: Compass },
    { id: "library" as const, label: c.library, icon: BookOpen },
    { id: "calculator" as const, label: c.calculator, icon: Calculator },
    { id: "practice" as const, label: c.practice, icon: GraduationCap },
    { id: "saved" as const, label: c.saved, icon: Bookmark },
  ];

  function renderSidebar() {
    return (
      <aside className={"sidebar" + (mobileMenuOpen ? " mobile-open" : "")}>
        <div className="brand-lockup">
          <div className="brand-mark"><Sigma size={23} strokeWidth={2.1} /></div>
          <div><strong>mathverse<span>.</span></strong><small>{c.tagline}</small></div>
          <button className="icon-button sidebar-close" type="button" onClick={() => setMobileMenuOpen(false)} aria-label={c.close}><X size={18} /></button>
        </div>
        <div className="sidebar-section">
          <span className="sidebar-caption">{c.workspace}</span>
          <nav className="sidebar-nav" aria-label={c.workspace}>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button className={"nav-link" + (view === item.id ? " active" : "")} type="button" key={item.id} onClick={() => navigate(item.id)}>
                  <Icon size={18} strokeWidth={1.9} />
                  <span>{item.label}</span>
                  {item.id === "saved" && savedIds.length > 0 && <span className="nav-count">{savedIds.length}</span>}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="sidebar-section topic-sidebar-section">
          <div className="sidebar-caption-row"><span className="sidebar-caption">{c.topics}</span><span>{mathCategories.length}</span></div>
          <button className={"topic-nav-link" + (topicFilter === "all" && view !== "saved" ? " selected" : "")} type="button" onClick={() => { setTopicFilter("all"); navigate("library"); }}>
            <Grid2X2 size={16} /><span>{c.allTopics}</span>
          </button>
          {mathCategories.map((category) => {
            const Icon = iconForTopic[category.id] ?? Sigma;
            return (
              <button className={"topic-nav-link" + (topicFilter === category.id ? " selected" : "")} type="button" key={category.id} onClick={() => { setTopicFilter(category.id); setView("library"); setMobileMenuOpen(false); }}>
                <Icon size={16} /><span>{textOf(category.name, locale)}</span>
              </button>
            );
          })}
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-icon"><Lightbulb size={17} /></div>
            <p>{c.levelUp}</p>
            <button type="button" onClick={() => navigate("practice")}>{c.practice}<ArrowRight size={14} /></button>
          </div>
          <div className="sidebar-meta"><span>v1.0 · Mathverse</span><span>●</span><span>{c.signInFree}</span></div>
        </div>
      </aside>
    );
  }

  function renderHeader() {
    const pageTitle = view === "home" ? c.home : view === "library" ? c.library : view === "calculator" ? c.calculator : view === "practice" ? c.practice : c.saved;
    return (
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button mobile-menu-trigger" type="button" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Mathverse</span><ChevronRight size={14} /><strong>{pageTitle}</strong></div>
        </div>
        <div className="topbar-actions">
          <button className="topbar-tool" type="button" onClick={() => setLocale(isRTL ? "en" : "ar")} aria-label="Change language"><Languages size={17} /><span>{isRTL ? "EN" : "عربي"}</span></button>
          <button className="icon-button theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <div className="avatar-mark">M</div>
        </div>
      </header>
    );
  }

  function renderHome() {
    const featured = mathProblems.slice(0, 3);
    return (
      <>
        <section className="hero-panel">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-dot" />{c.heroEyebrow}</div>
            <h1>{c.heroTitle}</h1>
            <p>{c.heroDescription}</p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => navigate("library")}>{c.exploreLibrary}<ArrowRight size={17} /></button>
              <button className="hero-secondary-button" type="button" onClick={() => navigate("calculator")}><Calculator size={17} />{c.openCalculator}</button>
            </div>
            <div className="hero-proof"><span><Check size={14} />{c.signInFree}</span><span><Check size={14} />{c.workedMethods}</span></div>
          </div>
          <div className="math-art" aria-hidden="true">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-equation equation-a">∫ f(x) dx</div>
            <div className="art-equation equation-b">a² + b² = c²</div>
            <div className="art-equation equation-c">∑ xᵢ / n</div>
            <div className="art-core"><Sigma size={56} strokeWidth={1.35} /></div>
            <div className="art-dot dot-one" /><div className="art-dot dot-two" /><div className="art-dot dot-three" />
          </div>
          <div className="hero-grid-lines" />
        </section>

        <section className="stats-row" aria-label="Library statistics">
          <div className="stat-item"><div className="stat-icon purple"><BookOpen size={18} /></div><div><strong>{mathProblems.length}</strong><span>{c.curatedProblems}</span></div></div>
          <div className="stat-item"><div className="stat-icon teal"><Grid2X2 size={18} /></div><div><strong>{mathCategories.length}</strong><span>{c.subjectAreas}</span></div></div>
          <div className="stat-item"><div className="stat-icon amber"><Lightbulb size={18} /></div><div><strong>{mathProblems.reduce((sum, problem) => sum + problem.methods.length, 0)}</strong><span>{c.workedMethods}</span></div></div>
          <div className="stat-item"><div className="stat-icon blue"><GraduationCap size={18} /></div><div><strong>4</strong><span>{c.learningPaths}</span></div></div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div><span className="section-eyebrow">{c.popular}</span><h2>{c.browseBySubject}</h2><p>{c.browseDescription}</p></div>
            <button className="text-link desktop-link" type="button" onClick={() => navigate("library")}>{c.viewAll}<ArrowRight size={15} /></button>
          </div>
          <div className="category-grid">
            {mathCategories.slice(0, 6).map((category) => {
              const Icon = iconForTopic[category.id] ?? Sigma;
              const count = mathProblems.filter((problem) => problem.categoryId === category.id).length;
              return (
                <button className="category-card" type="button" key={category.id} onClick={() => { setTopicFilter(category.id); navigate("library"); }}>
                  <div className={"category-icon icon-" + category.id}><Icon size={20} /></div>
                  <div className="category-card-copy"><strong>{textOf(category.name, locale)}</strong><span>{textOf(category.description, locale)}</span></div>
                  <div className="category-arrow"><span>{count}</span><ChevronRight size={17} /></div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="content-section featured-section">
          <div className="section-heading">
            <div><span className="section-eyebrow">{c.featuredProblems}</span><h2>{c.levelUp}</h2><p>{c.featuredDescription}</p></div>
            <button className="text-link desktop-link" type="button" onClick={() => navigate("library")}>{c.viewAll}<ArrowRight size={15} /></button>
          </div>
          <div className="problem-grid">
            {featured.map((problem) => <ProblemCard key={problem.id} problem={problem} locale={locale} saved={savedIds.includes(problem.id)} onOpen={() => setSelectedProblem(problem)} onToggleSaved={() => toggleSaved(problem.id)} />)}
          </div>
        </section>
      </>
    );
  }

  function renderLibrary() {
    const heading = view === "saved" ? c.savedTitle : c.problemLibrary;
    const description = view === "saved" ? c.savedDescription : c.libraryDescription;
    return (
      <section className="library-page">
        <div className="page-intro">
          <div><span className="section-eyebrow">{c.topic}</span><h1>{heading}</h1><p>{description}</p></div>
          <div className="library-count"><strong>{visibleProblems.length}</strong><span>{c.results}</span></div>
        </div>
        <div className="library-toolbar">
          <label className="search-box"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={c.searchPlaceholder} aria-label={c.searchPlaceholder} />{query && <button type="button" onClick={() => setQuery("")} aria-label={c.close}><X size={15} /></button>}</label>
          <div className="toolbar-filters">
            <button className={"filter-chip" + (topicFilter === "all" ? " active" : "")} type="button" onClick={() => setTopicFilter("all")}>{c.filterAll}</button>
            <button className={"filter-chip" + (view === "saved" ? " active" : "")} type="button" onClick={() => navigate("saved")}>{c.filterSaved}<Bookmark size={14} /></button>
          </div>
        </div>
        {view !== "saved" && <div className="topic-chips">
          {mathCategories.map((category) => <button className={"topic-chip" + (topicFilter === category.id ? " active" : "")} key={category.id} type="button" onClick={() => setTopicFilter(topicFilter === category.id ? "all" : category.id)}>{textOf(category.name, locale)}</button>)}
        </div>}
        {visibleProblems.length > 0 ? <div className="problem-grid library-grid">
          {visibleProblems.map((problem) => <ProblemCard key={problem.id} problem={problem} locale={locale} saved={savedIds.includes(problem.id)} onOpen={() => setSelectedProblem(problem)} onToggleSaved={() => toggleSaved(problem.id)} />)}
        </div> : (
          <div className="empty-state"><div className="empty-icon"><Search size={24} /></div><h3>{view === "saved" && savedProblems.length === 0 ? c.emptySaved : c.noResults}</h3><p>{view === "saved" && savedProblems.length === 0 ? c.emptySavedDescription : c.noResultsDescription}</p><button className="primary-button" type="button" onClick={() => { setQuery(""); setTopicFilter("all"); navigate("library"); }}>{c.startExploring}<ArrowRight size={16} /></button></div>
        )}
        <p className="library-disclaimer"><Lightbulb size={15} />{c.libraryNote}</p>
      </section>
    );
  }

  function renderCalculator() {
    return (
      <section className="tools-page">
        <div className="page-intro"><div><span className="section-eyebrow">{c.mathTools}</span><h1>{c.mathTools}</h1><p>{c.toolsDescription}</p></div><div className="tools-intro-icon"><Calculator size={25} /></div></div>
        <div className="tool-workspace">
          <div className="tool-tabs">
            <button type="button" className={calcMode === "expression" ? "active" : ""} onClick={() => { setCalcMode("expression"); setEquationResult(null); setCalcError(false); }}><Calculator size={16} />{c.expression}</button>
            <button type="button" className={calcMode === "linear" ? "active" : ""} onClick={() => { setCalcMode("linear"); setCalcResult(null); setEquationResult(null); setCalcError(false); }}><Sigma size={16} />{c.linearEquation}</button>
            <button type="button" className={calcMode === "quadratic" ? "active" : ""} onClick={() => { setCalcMode("quadratic"); setCalcResult(null); setEquationResult(null); setCalcError(false); }}><TrendingUp size={16} />{c.quadraticEquation}</button>
          </div>
          <div className="tool-content">
            {calcMode === "expression" ? (
              <div className="calculator-panel">
                <div className="calculator-panel-heading"><span className="panel-kicker">{c.expression}</span><h2>{c.calculate}</h2><p>{c.calculatorNote}</p></div>
                <label className="field-label">{c.expression}<input className="expression-input" dir="ltr" value={expression} onChange={(event) => { setExpression(event.target.value); setCalcError(false); }} onKeyDown={(event) => { if (event.key === "Enter") runExpression(); }} placeholder={c.expressionHint} /></label>
                <div className="expression-examples"><button type="button" onClick={() => setExpression("(18 * 250) / 100")}>18% of 250</button><button type="button" onClick={() => setExpression("(2 + 3) ^ 2")}> (2 + 3)² </button><button type="button" onClick={() => setExpression("144 / 12 + 7 * 3")}>144 ÷ 12 + 7 × 3</button></div>
                <button className="primary-button wide-button" type="button" onClick={runExpression}>{c.calculate}<ArrowRight size={16} /></button>
                {calcError && <p className="error-message" role="alert">{c.calculationError}</p>}
                {calcResult !== null && <div className="calculation-result"><span className="panel-kicker">{c.result}</span><strong dir="ltr">{calcResult}</strong><span className="success-caption"><CheckCircle2 size={15} />{c.correct}</span></div>}
              </div>
            ) : (
              <div className="calculator-panel equation-panel">
                <div className="calculator-panel-heading"><span className="panel-kicker">{c.equationForm}</span><h2 dir="ltr">{calcMode === "linear" ? c.linearForm : c.quadraticForm}</h2><p>{c.equationNote}</p></div>
                <div className="coefficient-fields">
                  {(calcMode === "linear" ? linearCoefficients : quadraticCoefficients).a !== undefined && ["a", "b", "c"].map((key) => {
                    const current = calcMode === "linear" ? linearCoefficients : quadraticCoefficients;
                    const setter = calcMode === "linear" ? setLinearCoefficients : setQuadraticCoefficients;
                    const label = key === "a" ? c.coefficientA : key === "b" ? c.coefficientB : c.coefficientC;
                    return <label className="field-label" key={key}>{label}<input type="number" step="any" value={current[key as keyof typeof current]} onChange={(event) => { setter((old) => ({ ...old, [key]: event.target.value })); setCalcError(false); }} /></label>;
                  })}
                </div>
                <button className="primary-button wide-button" type="button" onClick={runEquation}>{c.solve}<ArrowRight size={16} /></button>
                {calcError && <p className="error-message" role="alert">{c.calculationError}</p>}
                {equationResult && <div className="equation-result">
                  <div className="calculation-result"><span className="panel-kicker">{c.finalAnswer}</span><strong dir="ltr">{equationResult.answer}</strong></div>
                  <div className="equation-steps"><h3>{c.solutionSteps}</h3><ol>{equationResult.steps.map((step, index) => <li key={index}><span>{index + 1}</span>{step}</li>)}</ol></div>
                  {equationResult.alternative && <div className="alternative-box"><span className="panel-kicker">{c.alternativeSolution}</span><h4>{equationResult.alternative.title}</h4><ol>{equationResult.alternative.steps.map((step, index) => <li key={index}>{step}</li>)}</ol></div>}
                </div>}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  function renderPractice() {
    const question = practiceQuestions[practiceIndex];
    if (practiceFinished) {
      return <section className="practice-page"><div className="completion-card"><div className="completion-icon"><GraduationCap size={30} /></div><span className="section-eyebrow">{c.practice}</span><h1>{c.quizComplete}</h1><div className="score-display"><strong>{practiceScore}</strong><span>/ {practiceQuestions.length}</span></div><p>{c.score}</p><div className="score-track"><span style={{ width: ((practiceScore / practiceQuestions.length) * 100) + "%" }} /></div><button className="primary-button" type="button" onClick={startPracticeOver}>{c.tryAgain}<ArrowRight size={16} /></button></div></section>;
    }
    return (
      <section className="practice-page">
        <div className="page-intro"><div><span className="section-eyebrow">{c.practice}</span><h1>{c.practiceTitle}</h1><p>{c.practiceDescription}</p></div><div className="practice-progress-label"><span>{c.questionCount} {practiceIndex + 1} {c.of} {practiceQuestions.length}</span><strong>{practiceScore} / {practiceQuestions.length}</strong></div></div>
        <div className="practice-card">
          <div className="practice-progress"><span style={{ width: (((practiceIndex + 1) / practiceQuestions.length) * 100) + "%" }} /></div>
          <div className="question-meta"><span><Zap size={15} />{c.popular}</span><span><Clock3 size={15} />{practiceIndex + 1} / {practiceQuestions.length}</span></div>
          <h2>{textOf(question.question, locale)}</h2>
          <p className="choose-hint">{c.chooseAnswer}</p>
          <div className="answer-options">
            {question.options.map((option, index) => {
              const selected = practiceAnswer === index;
              const correct = practiceChecked && index === question.correct;
              const wrong = practiceChecked && selected && index !== question.correct;
              return <button className={"answer-option" + (selected ? " selected" : "") + (correct ? " correct" : "") + (wrong ? " wrong" : "")} type="button" key={option} disabled={practiceChecked} onClick={() => setPracticeAnswer(index)}><span className="option-letter">{String.fromCharCode(65 + index)}</span><strong dir="ltr">{option}</strong>{correct && <CheckCircle2 size={18} />}{wrong && <X size={18} />}</button>;
            })}
          </div>
          {practiceChecked && <div className={"practice-feedback " + (practiceAnswer === question.correct ? "is-correct" : "is-wrong")}><strong>{practiceAnswer === question.correct ? c.correct : c.incorrect}</strong><p>{textOf(question.explanation, locale)}</p></div>}
          <div className="practice-footer"><span>{c.score}: {practiceScore}</span>{practiceChecked ? <button className="primary-button" type="button" onClick={nextPracticeQuestion}>{practiceIndex === practiceQuestions.length - 1 ? c.quizComplete : c.nextQuestion}<ArrowRight size={16} /></button> : <button className="primary-button" type="button" disabled={practiceAnswer === null} onClick={checkPracticeAnswer}>{c.checkAnswer}<Check size={16} /></button>}</div>
        </div>
      </section>
    );
  }

  return (
    <div className={"app-shell theme-" + theme} dir={isRTL ? "rtl" : "ltr"}>
      {renderSidebar()}
      <div className="main-column">
        {renderHeader()}
        <main className="main-content">
          {view === "home" && renderHome()}
          {(view === "library" || view === "saved") && renderLibrary()}
          {view === "calculator" && renderCalculator()}
          {view === "practice" && renderPractice()}
          <footer className="site-footer">
            <div className="footer-credit"><span>{c.builtWith}</span><a href="https://7ijazi.vercel.app/" target="_blank" rel="noreferrer">7ijazi</a></div>
            <span className="footer-center">© 2026 {c.allRights}</span>
            <span className="footer-made">{c.madeIn}</span>
          </footer>
        </main>
      </div>
      {mobileMenuOpen && <button className="mobile-scrim" type="button" aria-label={c.close} onClick={() => setMobileMenuOpen(false)} />}
      {selectedProblem && <ProblemDetail problem={selectedProblem} locale={locale} saved={savedIds.includes(selectedProblem.id)} onClose={() => setSelectedProblem(null)} onToggleSaved={() => toggleSaved(selectedProblem.id)} />}
    </div>
  );
}

export default App;
