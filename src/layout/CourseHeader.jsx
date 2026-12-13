const WEEK_META = {
  1: {
    eyebrow: "WEEK 1 · PROPOSITIONAL LOGIC FOUNDATIONS",
    title: "Propositions and Truth Tables",
    description: "Identify propositions, use logical connectives, and build truth tables from the foundations up.",
    chips: ["T or F: never both", "¬ · ∧ · ∨ · → · ↔"],
  },
  2: {
    eyebrow: "WEEK 2 · APPLICATIONS",
    title: "Propositional Logic in Use",
    description: "Translate English rules, system requirements, and Boolean searches, then solve logical puzzles.",
    chips: ["local ∨ (login ∧ remote)", "cats ∧ ¬dogs"],
  },
  3: {
    eyebrow: "WEEK 3 · PROPOSITIONAL EQUIVALENCES",
    title: "Laws, One Step at a Time",
    description: "Write the law beside every transformation, show each substitution, and verify equivalences with truth tables.",
    chips: ["p → q ≡ ¬p ∨ q", "¬(p ∧ q) ≡ ¬p ∨ ¬q"],
  },
  4: {
    eyebrow: "WEEK 4 · PREDICATES AND QUANTIFIERS",
    title: "Reasoning About Objects",
    description: "Use predicates, domains, and universal or existential quantifiers to express claims about objects.",
    chips: ["∀x P(x): for every x", "∃x P(x): for some x"],
  },
  5: {
    eyebrow: "WEEK 5 · NESTED QUANTIFIERS",
    title: "Order and Scope Matter",
    description: "Translate and evaluate statements with multiple quantifiers, tracking which choices depend on earlier ones.",
    chips: ["∀x∃y P(x,y)", "∃y∀x P(x,y)"],
  },
  6: {
    eyebrow: "WEEK 6 · RULES OF INFERENCE",
    title: "Build Numbered Arguments",
    description: "Apply valid inference rules one line at a time and cite the exact earlier lines supporting each conclusion.",
    chips: ["4. q · Modus Ponens, lines 1 and 3", "5. r · Modus Ponens, lines 2 and 4"],
  },
  7: {
    eyebrow: "WEEK 7 · PROOF METHODS AND LOGIC GAMES",
    title: "Proofs in Action",
    description: "Explore proof strategies and apply them to tiling and the game of Chomp.",
    chips: ["Proof methods", "Tiling · Chomp"],
  },
  8: {
    eyebrow: "WEEK 8 · SETS, FUNCTIONS, SEQUENCES AND SUMS",
    title: "Sets, Functions, Sequences and Sums",
    description: "Study sets and operations, functions, Cartesian products, sequences, summations, and counting rules.",
    chips: ["f: A → B", "|A × B| = |A| · |B|"],
  },
  9: {
    eyebrow: "WEEK 9 · MATHEMATICAL INDUCTION",
    title: "Mathematical Induction",
    description: "Prove a statement for every positive integer using a base case and an inductive step.",
    chips: ["P(1)", "P(k) → P(k+1)"],
  },
  10: {
    eyebrow: "WEEK 10 · STRONG INDUCTION AND RECURSION",
    title: "Strong Induction and Recursion",
    description: "Use strong induction, well ordering, recursive definitions, and recurrence relations.",
    chips: ["P(1..k) → P(k+1)", "a(n) = a(n-1) + a(n-2)"],
  },
  11: {
    eyebrow: "WEEK 11 · CUMULATIVE PRACTICE",
    title: "Predicate and Quantifier Workbook",
    description: "Work through predicate translations, quantifiers, nested statements, and system specifications.",
    chips: ["Given · Asked · Solution", "Translate · Negate · Explain"],
  },
};

export default function CourseHeader({ week }) {
  const meta = WEEK_META[week] ?? WEEK_META[1];
  return (
    <header className="border-b border-[#211934] px-3 sm:px-5 lg:px-6 py-5 md:py-8">
      <div className="max-w-screen-2xl mx-auto">
        <p className="font-mono text-[11px] sm:text-xs text-[#B48CFF] tracking-wide">{meta.eyebrow} · DISCRETE MATHEMATICS</p>
        <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl font-semibold text-white mt-2 sm:mt-3 leading-tight">{meta.title}</h1>
        <p className="text-sm sm:text-base text-[#9C93B3] mt-2">{meta.description}</p>
        <div className="mt-4 sm:mt-5 flex flex-wrap gap-2 sm:gap-3 font-mono text-xs sm:text-sm text-[#5B5470]">
          {meta.chips.map((chip) => <span key={chip} className="px-3 py-1.5 rounded-lg bg-[#130E20] border border-[#2A2140]">{chip}</span>)}
        </div>
      </div>
    </header>
  );
}
