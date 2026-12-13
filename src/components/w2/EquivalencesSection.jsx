import { useState } from "react";
import { Check, Lightbulb, RotateCcw, Sparkles, Trophy, X } from "lucide-react";
import confetti from "canvas-confetti";

const LAWS = [
  {
    name: "Conditional disjunction", cue: "Definition of →", law: "p → q ≡ ¬p ∨ q", tip: "The only broken promise is p true and q false.",
    vars: ["p", "q"], rows: [["T", "T", "T", "T"], ["T", "F", "F", "F"], ["F", "T", "T", "T"], ["F", "F", "T", "T"]],
  },
  {
    name: "De Morgan", cue: "Break + flip", law: "¬(p ∧ q)  ≡  ¬p ∨ ¬q", tip: "Push ¬ inside every term and flip ∧ ↔ ∨.",
    vars: ["p", "q"], rows: [["T", "T", "F", "F"], ["T", "F", "T", "T"], ["F", "T", "T", "T"], ["F", "F", "T", "T"]],
  },
  {
    name: "De Morgan", cue: "Break + flip", law: "¬(p ∨ q)  ≡  ¬p ∧ ¬q", tip: "Use the same move for a negated OR.",
    vars: ["p", "q"], rows: [["T", "T", "F", "F"], ["T", "F", "F", "F"], ["F", "T", "F", "F"], ["F", "F", "T", "T"]],
  },
  {
    name: "Double negation", cue: "Two NOTs cancel", law: "¬¬p  ≡  p", tip: "Like two sign flips: back to the original.",
    vars: ["p"], rows: [["T", "T", "T"], ["F", "F", "F"]],
  },
  {
    name: "Negation law", cue: "A thing + its opposite", law: "p ∨ ¬p  ≡  T", tip: "At least one of p and not-p is always true.",
    vars: ["p"], rows: [["T", "T", "T"], ["F", "T", "T"]],
  },
  {
    name: "Negation law", cue: "A thing + its opposite", law: "p ∧ ¬p  ≡  F", tip: "They can never both be true.",
    vars: ["p"], rows: [["T", "F", "F"], ["F", "F", "F"]],
  },
  {
    name: "Absorption", cue: "p already covers p AND q", law: "p ∨ (p ∧ q)  ≡  p", tip: "If p is true, the whole OR is true; if p is false, both sides are false.",
    vars: ["p", "q"], rows: [["T", "T", "T", "T"], ["T", "F", "T", "T"], ["F", "T", "F", "F"], ["F", "F", "F", "F"]],
  },
  {
    name: "Contrapositive", cue: "Reverse + negate both", law: "p → q ≡ ¬q → ¬p", tip: "This is equivalent. The converse q → p is not.",
    vars: ["p", "q"], rows: [["T", "T", "T", "T"], ["T", "F", "F", "F"], ["F", "T", "T", "T"], ["F", "F", "T", "T"]],
  },
  { name: "Identity", cue: "Neutral values", law: "p ∧ T ≡ p;  p ∨ F ≡ p", tip: "AND with T and OR with F leave the proposition unchanged." },
  { name: "Domination", cue: "A forced result", law: "p ∨ T ≡ T;  p ∧ F ≡ F", tip: "OR with T is always true; AND with F is always false." },
  { name: "Idempotent", cue: "Duplicates collapse", law: "p ∨ p ≡ p;  p ∧ p ≡ p", tip: "Repeating the same proposition does not change its value." },
  { name: "Commutative", cue: "Order can swap", law: "p ∨ q ≡ q ∨ p;  p ∧ q ≡ q ∧ p", tip: "The order of the inputs does not affect AND or OR." },
  { name: "Associative", cue: "Regroup freely", law: "(p ∨ q) ∨ r ≡ p ∨ (q ∨ r);  (p ∧ q) ∧ r ≡ p ∧ (q ∧ r)", tip: "Regroup repeated ANDs or repeated ORs without changing order." },
  { name: "Distributive", cue: "Expand or factor", law: "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)", tip: "AND distributes over OR. The reverse direction factors out the shared term." },
  { name: "Distributive", cue: "Expand or factor", law: "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)", tip: "OR distributes over AND; use it to expand or factor expressions." },
  { name: "Absorption", cue: "The shared condition makes the extra part redundant", law: "p ∨ (p ∧ q) ≡ p;  p ∧ (p ∨ q) ≡ p", tip: "The extra copy of p already determines the result, so the expression involving q adds nothing." },
  { name: "Conditional form of OR", cue: "Rewrite an OR as an implication", law: "p ∨ q ≡ ¬p → q", tip: "If p is false, q must be true; if p is true, the disjunction already holds." },
  { name: "Negated conditional", cue: "Find the one failing case", law: "¬(p → q) ≡ p ∧ ¬q", tip: "The conditional fails exactly when its hypothesis is true and its conclusion is false." },
  { name: "Combining conclusions", cue: "Same condition, joined outcomes", law: "(p → q) ∧ (p → r) ≡ p → (q ∧ r)", tip: "When the same condition guarantees both q and r, combine them into one conclusion." },
  { name: "Combining conditions", cue: "Either condition leads to the same outcome", law: "(p → r) ∧ (q → r) ≡ (p ∨ q) → r", tip: "If either p or q is enough to guarantee r, combine the conditions with OR." },
];

const CONDITIONAL_LAWS = [
  ["p → q ≡ ¬p ∨ q", "Definition of → (conditional disjunction)", "Replace an implication with an OR whose first part is ¬p."],
  ["p → q ≡ ¬q → ¬p", "Contrapositive", "Reverse the propositions and negate both. This is equivalent to the original conditional."],
  ["p ∨ q ≡ ¬p → q", "Conditional form of OR", "If p is false, q must hold; if p is true, the OR already holds."],
  ["¬(p → q) ≡ p ∧ ¬q", "Negated conditional", "A conditional is false only when p is true and q is false."],
  ["(p → q) ∧ (p → r) ≡ p → (q ∧ r)", "Combining conclusions", "The same condition p guarantees both conclusions."],
  ["(p → r) ∧ (q → r) ≡ (p ∨ q) → r", "Combining conditions", "Either condition is sufficient for the shared conclusion r."],
];

const WORKED_EXAMPLES = [
  {
    title: "Example 1: simplify ¬(p → q)",
    problem: "¬(p → q)",
    steps: [
      { law: "Implication law", lawForm: "a → b ≡ ¬a ∨ b", cue: "Substitute a = p and b = q", result: "¬(¬p ∨ q)", note: "First rewrite the implication so there is no arrow left to deal with." },
      { law: "De Morgan's law", lawForm: "¬(a ∨ b) ≡ ¬a ∧ ¬b", cue: "Substitute a = ¬p and b = q", result: "¬¬p ∧ ¬q", note: "Distribute the outer NOT across the OR and flip ∨ into ∧." },
      { law: "Double negation", lawForm: "¬¬a ≡ a", cue: "Substitute a = p", result: "p ∧ ¬q", note: "Two NOTs on p cancel out." },
    ],
    final: "p ∧ ¬q",
    meaning: "\"Not (if p then q)\" really means \"p is true, but q is false\". This is exactly the one case that breaks the promise.",
  },
  {
    title: "Example 2: simplify (p ∧ q) ∨ (p ∧ ¬q)",
    problem: "(p ∧ q) ∨ (p ∧ ¬q)",
    steps: [
      { law: "Distributive law", lawForm: "(a ∧ b) ∨ (a ∧ c) ≡ a ∧ (b ∨ c)", cue: "Substitute a = p, b = q, c = ¬q", result: "p ∧ (q ∨ ¬q)", note: "Both terms share p, so pull it outside the parentheses." },
      { law: "Complement law", lawForm: "a ∨ ¬a ≡ T", cue: "Substitute a = q", result: "p ∧ T", note: "q or not-q is always true, no matter what q is." },
      { law: "Identity law", lawForm: "a ∧ T ≡ a", cue: "Substitute a = p", result: "p", note: "ANDing with T never changes the other side." },
    ],
    final: "p",
    meaning: "Whether q is true or false doesn't matter here. The expression only ever depends on p.",
  },
  {
    title: "Example 3: simplify ¬(p ∨ q) ∨ (¬p ∧ q)",
    problem: "¬(p ∨ q) ∨ (¬p ∧ q)",
    steps: [
      { law: "De Morgan's law", lawForm: "¬(a ∨ b) ≡ ¬a ∧ ¬b", cue: "Substitute a = p and b = q", result: "(¬p ∧ ¬q) ∨ (¬p ∧ q)", note: "Break the negated OR first." },
      { law: "Distributive law", lawForm: "(a ∧ b) ∨ (a ∧ c) ≡ a ∧ (b ∨ c)", cue: "Substitute a = ¬p, b = ¬q, c = q", result: "¬p ∧ (¬q ∨ q)", note: "Both terms share ¬p." },
      { law: "Complement law", lawForm: "a ∨ ¬a ≡ T", cue: "Substitute a = q", result: "¬p ∧ T", note: "q or not-q is always true." },
      { law: "Identity law", lawForm: "a ∧ T ≡ a", cue: "Substitute a = ¬p", result: "¬p", note: "ANDing with T never changes the other side." },
    ],
    final: "¬p",
    meaning: "No matter what q is, the whole expression only ever tracks the opposite of p.",
  },
  {
    title: "Example 4: prove ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬q",
    problem: "¬(p ∨ (¬p ∧ q))",
    steps: [
      { law: "De Morgan's law", lawForm: "¬(a ∨ b) ≡ ¬a ∧ ¬b", cue: "Substitute a = p and b = (¬p ∧ q)", result: "¬p ∧ ¬(¬p ∧ q)", note: "Apply De Morgan to the outer negation." },
      { law: "De Morgan's law", lawForm: "¬(a ∧ b) ≡ ¬a ∨ ¬b", cue: "Substitute a = ¬p and b = q", result: "¬p ∧ (¬¬p ∨ ¬q)", note: "Apply De Morgan to the remaining negated conjunction." },
      { law: "Double negation", lawForm: "¬¬a ≡ a", cue: "Substitute a = p", result: "¬p ∧ (p ∨ ¬q)", note: "Cancel the double negation on p." },
      { law: "Distributive law", lawForm: "a ∧ (b ∨ c) ≡ (a ∧ b) ∨ (a ∧ c)", cue: "Substitute a = ¬p, b = p, c = ¬q", result: "(¬p ∧ p) ∨ (¬p ∧ ¬q)", note: "Distribute ¬p across the OR." },
      { law: "Negation law", lawForm: "a ∧ ¬a ≡ F", cue: "Use ¬p ∧ p ≡ F", result: "F ∨ (¬p ∧ ¬q)", note: "A proposition and its negation cannot both be true." },
      { law: "Identity law", lawForm: "F ∨ a ≡ a", cue: "Substitute a = (¬p ∧ ¬q)", result: "¬p ∧ ¬q", note: "OR with false leaves the other proposition unchanged." },
    ],
    final: "¬p ∧ ¬q",
    meaning: "The inside simplifies to p ∨ q; its negation is true exactly when both p and q are false.",
  },
  {
    title: "Example 5: prove (p ∧ q) → (p ∨ q) ≡ T",
    problem: "(p ∧ q) → (p ∨ q)",
    steps: [
      { law: "Conditional disjunction", lawForm: "a → b ≡ ¬a ∨ b", cue: "Substitute a = (p ∧ q), b = (p ∨ q)", result: "¬(p ∧ q) ∨ (p ∨ q)", note: "Rewrite the conditional using the definition of implication." },
      { law: "De Morgan's law", lawForm: "¬(a ∧ b) ≡ ¬a ∨ ¬b", cue: "Substitute a = p and b = q", result: "(¬p ∨ ¬q) ∨ (p ∨ q)", note: "Expand the negated conjunction." },
      { law: "Commutative and associative laws", lawForm: "A ∨ B ≡ B ∨ A; (A ∨ B) ∨ C ≡ A ∨ (B ∨ C)", cue: "Regroup and reorder to pair each proposition with its negation", result: "(¬p ∨ p) ∨ (¬q ∨ q)", note: "Rearrange the terms without changing their truth value." },
      { law: "Negation law", lawForm: "a ∨ ¬a ≡ T", cue: "Apply to p and q", result: "T ∨ T", note: "Each proposition OR its negation is always true." },
      { law: "Domination law", lawForm: "a ∨ T ≡ T", cue: "Substitute a = T", result: "T", note: "An OR with true is always true, so the original statement is a tautology." },
    ],
    final: "T",
    meaning: "Whenever p ∧ q is true, p ∨ q is true too, so the conditional holds for every assignment.",
  },
];

const CHALLENGES = [
  {
    prompt: "Which shortcut rewrites p → q?",
    options: ["¬p ∨ q", "p ∨ ¬q", "¬q → ¬p"],
    answer: 0,
    why: "An implication fails only at p = T and q = F, exactly like ¬p ∨ q.",
  },
  {
    prompt: "Simplify ¬(p ∨ q).",
    options: ["¬p ∨ ¬q", "¬p ∧ ¬q", "p ∧ q"],
    answer: 1,
    why: "De Morgan: distribute NOT and flip OR into AND.",
  },
  {
    prompt: "What does p ∧ ¬p always become?",
    options: ["T", "F", "p"],
    answer: 1,
    why: "p and its opposite cannot both be true: a contradiction.",
  },
  {
    prompt: "Simplify (p ∧ q) ∨ (p ∧ ¬q).",
    options: ["p", "q", "T"],
    answer: 0,
    why: "Factor out p: p ∧ (q ∨ ¬q). Since q ∨ ¬q ≡ T, this becomes p ∧ T ≡ p.",
  },
  {
    prompt: "Which statement is logically equivalent to p → q?",
    options: ["q → p", "¬p → ¬q", "¬q → ¬p"],
    answer: 2,
    why: "The contrapositive ¬q → ¬p always matches p → q. The converse and inverse do not.",
  },
];

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl bg-[#130E20] border border-[#2A2140] ${className}`}>{children}</div>;
}

function TruthTable({ headers, rows }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-[#2A2140]">
      <table className="w-full min-w-max font-mono text-xs text-center border-collapse">
        <thead className="bg-[#1A1330] text-[#F4B942]">
          <tr>{headers.map((header) => <th key={header} className="px-2 py-1.5">{header}</th>)}</tr>
        </thead>
        <tbody className="text-[#E4D9FF]">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-[#2A2140]">
              {row.map((value, cellIndex) => <td key={cellIndex} className="px-2 py-1.5">{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EquivalenceFoundations() {
  return (
    <div className="grid lg:grid-cols-3 gap-3">
      <Card className="p-4">
        <p className="font-mono text-xs text-[#F4B942]">01 - WHY EQUIVALENCES</p>
        <h3 className="mt-2 text-white font-heading font-semibold">Truth tables can get large</h3>
        <p className="mt-2 text-sm text-[#9C93B3]">Truth tables are always a valid way to check equivalence. But n propositions require 2^n rows: 5 propositions need 32 rows, and 10 need 1,024. For long expressions, checking every row is cumbersome.</p>
      </Card>
      <Card className="p-4">
        <p className="font-mono text-xs text-[#F4B942]">02 - THE SOLUTION</p>
        <h3 className="mt-2 text-white font-heading font-semibold">Use propositional laws</h3>
        <p className="mt-2 text-sm text-[#9C93B3]">Equivalence laws let us replace one expression with another one step at a time. Each step stays logically valid, so the proof can be much shorter than a full truth table.</p>
      </Card>
      <Card className="p-4">
        <p className="font-mono text-xs text-[#F4B942]">03 - MENTAL MODEL</p>
        <h3 className="mt-2 text-white font-heading font-semibold">Like algebra for logic</h3>
        <p className="mt-2 text-sm text-[#9C93B3]">Treat each law like a familiar algebra formula: match its pattern, substitute the expressions, and write the equivalent result. The symbols describe digital statements instead of numbers.</p>
      </Card>
    </div>
  );
}

function TruthCategories() {
  const categories = [
    {
      name: "Tautology (T)",
      description: "Always true for every input combination.",
      headers: ["p", "¬p", "p ∨ ¬p"],
      rows: [["T", "F", "T"], ["F", "T", "T"]],
    },
    {
      name: "Contradiction (F)",
      description: "Always false for every input combination. You cannot be both ALIVE and DEAD at the same time.",
      headers: ["p", "¬p", "p ∧ ¬p"],
      rows: [["T", "F", "F"], ["F", "T", "F"]],
    },
    {
      name: "Contingency",
      description: "Sometimes true and sometimes false, depending on the inputs.",
      headers: ["p", "q", "p → q"],
      rows: [["T", "T", "T"], ["T", "F", "F"], ["F", "T", "T"], ["F", "F", "T"]],
    },
  ];
  return (
    <section>
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">TRUTH VALUE CATEGORIES</p>
      <h3 className="font-heading text-xl font-semibold text-white">Classify a compound proposition by its truth values</h3>
      <div className="mt-3 grid lg:grid-cols-3 gap-3">
        {categories.map((category) => (
          <Card key={category.name} className="p-4">
            <h4 className="text-white font-semibold">{category.name}</h4>
            <p className="mt-1 text-sm text-[#9C93B3]">{category.description}</p>
            <TruthTable headers={category.headers} rows={category.rows} />
          </Card>
        ))}
      </div>
    </section>
  );
}

function EquivalenceDefinition() {
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">CORE CONCEPT</p>
      <h3 className="font-heading text-xl font-semibold text-white">What is a logical equivalence?</h3>
      <p className="mt-2 text-sm text-[#9C93B3]">Two propositions A and B are logically equivalent when they have the same truth value in every possible case. Equivalently, A ↔ B is a tautology. We write <span className="font-mono text-[#F4B942]">A ≡ B</span>.</p>
      <div className="mt-4 grid md:grid-cols-3 gap-3">
        <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
          <p className="font-mono text-[#F4B942]">≡</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">A copy-paste rule: replace an expression with an equivalent one without changing its meaning.</p>
        </div>
        <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
          <p className="font-mono text-[#4ADE80]">T and F</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">T means true; F means false. In a law, T and F can also stand for tautology and contradiction.</p>
        </div>
        <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
          <p className="font-mono text-[#F4B942]">AND (∧) and OR (∨)</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">AND needs both inputs true. Inclusive OR needs at least one input true.</p>
        </div>
      </div>
      <div className="mt-4 border-t border-[#2A2140] pt-3">
        <p className="text-sm font-semibold text-white">How to prove equivalence</p>
        <p className="mt-1 text-sm text-[#9C93B3]">Build both truth tables and compare their final columns, or transform one expression into the other using a named equivalence law at every step.</p>
      </div>
    </Card>
  );
}

function ApplicationsOfEquivalence() {
  const applications = [
    ["Software development", "Simplify conditional logic while preserving its behavior."],
    ["Mathematical proofs", "Replace a statement with an equivalent form to make a proof easier to follow."],
    ["Hardware design", "Equivalent Boolean expressions can sometimes use fewer logic gates."],
    ["System architecture", "Check that specifications can be satisfied together and identify conflicting rules."],
  ];
  return (
    <div className="space-y-3">
      <Card className="p-4 sm:p-5">
        <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">WHY IT MATTERS</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {applications.map(([title, detail], index) => (
            <div key={title} className="border-l-2 border-[#F4B942] pl-3">
              <p className="font-mono text-xs text-[#F4B942]">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-sm font-semibold text-white">{title}</p>
              <p className="mt-1 text-xs text-[#9C93B3]">{detail}</p>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid lg:grid-cols-2 gap-3">
        <Card className="p-4">
          <p className="font-mono text-xs text-[#F4B942]">REAL-WORLD CASE 1 - DYNAMIC SQL</p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-xs text-[#E4D9FF]">{"SELECT * FROM products\nWHERE 1 = 1 AND category = 'electronics';"}</pre>
          <p className="mt-2 text-sm text-[#9C93B3]">Here, <span className="font-mono text-[#F4B942]">1 = 1</span> acts like T, so T ∧ categoryFilter is equivalent to categoryFilter. The constant condition also makes it easy for code to append more AND clauses.</p>
        </Card>
        <Card className="p-4">
          <p className="font-mono text-xs text-[#F4B942]">REAL-WORLD CASE 2 - FEATURE FLAGS</p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-xs text-[#E4D9FF]">{"if (user.hasAccess() && isFeatureEnabled) {\n  showFeature();\n}"}</pre>
          <p className="mt-2 text-sm text-[#9C93B3]">When <span className="font-mono text-[#F4B942]">isFeatureEnabled</span> is true, the condition has the same logical value as <span className="font-mono text-[#F4B942]">user.hasAccess()</span>. This is a logical simplification; whether a compiler performs a particular optimization depends on its implementation.</p>
        </Card>
      </div>
    </div>
  );
}

function ConditionalEquivalences() {
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">CONDITIONAL EQUIVALENCES</p>
      <h3 className="font-heading text-xl font-semibold text-white">Useful laws involving →</h3>
      <div className="mt-3 overflow-x-auto rounded-lg border border-[#2A2140]">
        <table className="w-full min-w-[640px] text-sm border-collapse">
          <thead className="bg-[#1A1330] text-[#F4B942] text-left"><tr><th className="p-2">Equivalence</th><th className="p-2">Law name</th><th className="p-2">Meaning</th></tr></thead>
          <tbody>{CONDITIONAL_LAWS.map(([law, name, meaning]) => (
            <tr key={law} className="border-t border-[#2A2140] align-top">
              <td className="p-2 font-mono text-[#E4D9FF]">{law}</td>
              <td className="p-2 text-white">{name}</td>
              <td className="p-2 text-[#9C93B3]">{meaning}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-[#E4D9FF]">Most-used: the contrapositive <span className="font-mono text-[#F4B942]">p → q ≡ ¬q → ¬p</span>. The two statements can read very differently, but their truth values always match.</p>
    </Card>
  );
}

function ConditionalTruthTableProof() {
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">TRUTH TABLE PROOF</p>
      <h3 className="font-heading text-xl font-semibold text-white">Prove p → q ≡ ¬p ∨ q</h3>
      <p className="mt-1 text-sm text-[#9C93B3]">Compare the final two columns for every possible assignment.</p>
      <TruthTable
        headers={["p", "q", "¬p", "p → q", "¬p ∨ q"]}
        rows={[["T", "T", "F", "T", "T"], ["T", "F", "F", "F", "F"], ["F", "T", "T", "T", "T"], ["F", "F", "T", "T", "T"]]}
      />
      <p className="mt-3 text-sm text-[#E4D9FF]">The final columns are both T, F, T, T. Since they match on every row, <span className="font-mono text-[#F4B942]">p → q ≡ ¬p ∨ q</span>.</p>
    </Card>
  );
}

function EquivalenceLawTable() {
  const conditionalForms = CONDITIONAL_LAWS.map(([law]) => law.replace(/\s/g, ""));
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">TABLE OF LOGICAL EQUIVALENCES</p>
      <h3 className="font-heading text-xl font-semibold text-white">Core laws at a glance</h3>
      <div className="mt-3 overflow-x-auto rounded-lg border border-[#2A2140]">
        <table className="w-full min-w-[700px] text-base border-collapse">
          <thead className="bg-[#1A1330] text-[#F4B942] text-left"><tr><th className="p-3">Equivalence</th><th className="p-3">Name</th><th className="p-3">Meaning</th></tr></thead>
          <tbody>{LAWS.filter((item) => !conditionalForms.includes(item.law.replace(/\s/g, ""))).map((item) => (
            <tr key={item.law} className="border-t border-[#2A2140] align-top">
              <td className="p-3 font-mono text-base sm:text-lg leading-relaxed text-[#E4D9FF]">
                <div className="space-y-1.5">
                  {item.law.split(/\s*;\s*|\s*\|\s*/).map((law, index) => <div key={`${item.name}-${index}`}>{law}</div>)}
                </div>
              </td>
              <td className="p-3 text-base text-white">{item.name}</td>
              <td className="p-3 text-base leading-relaxed text-[#9C93B3]">{item.tip}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-[#9C93B3]">T denotes a tautology (always true), and F denotes a contradiction (always false). Open each law card below to study its pattern and explanation.</p>
    </Card>
  );
}

function CheatKey() {
  const [open, setOpen] = useState(null);
  const [showProof, setShowProof] = useState(null);
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-[#F4B942]" />
        <p className="text-white font-heading font-semibold">Study the laws one by one</p>
      </div>
      <p className="mt-1 text-sm text-[#9C93B3]">Each card gives the exact law, a plain-language meaning, and a truth-table check where available.</p>
      <div className="mt-4 grid md:grid-cols-2 gap-2">
        {LAWS.map((item, index) => (
          <button
            key={item.law}
            onClick={() => setOpen(open === index ? null : index)}
            className={`rounded-xl border text-left px-4 py-3 transition ${open === index ? "bg-[#1D1530] border-[#7C3AED]" : "bg-[#0F0A1A] border-[#211934] hover:border-[#7C3AED]/60"}`}
          >
            <div className="flex justify-between gap-2">
              <span className="text-white text-base font-medium">{item.name}</span>
              <span className="text-[#F4B942] text-sm font-mono">{item.cue}</span>
            </div>
            <div className="font-mono text-[#E4D9FF] mt-2 text-base sm:text-lg leading-relaxed space-y-1">
              {item.law.split(/\s*;\s*|\s*\|\s*/).map((law, lawIndex) => <p key={`${item.name}-${lawIndex}`}>{law}</p>)}
            </div>
            {open === index && (
              <div className="mt-3 border-t border-[#2A2140] pt-3" onClick={(event) => event.stopPropagation()}>
                <p className="text-sm text-[#9C93B3] leading-relaxed">{item.tip}</p>
                {item.rows && <button
                  onClick={() => setShowProof(showProof === index ? null : index)}
                  className="mt-3 text-xs inline-flex items-center gap-1 text-[#B48CFF] hover:text-white"
                >
                  {showProof === index ? "Hide truth table" : "Prove it with a truth table →"}
                </button>}
                {showProof === index && item.rows && (
                  <table className="mt-2 w-full font-mono text-xs border-collapse overflow-hidden rounded-lg border border-[#2A2140]">
                    <thead className="bg-[#1A1330] text-[#F4B942]">
                      <tr>
                        {item.vars.map((v) => <th key={v} className="p-1.5">{v}</th>)}
                        <th className="p-1.5">LHS</th>
                        <th className="p-1.5">RHS</th>
                      </tr>
                    </thead>
                    <tbody className="text-center text-[#E4D9FF]">
                      {item.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-t border-[#2A2140]">
                          {row.map((value, cellIndex) => <td key={cellIndex} className="p-1.5">{value}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {showProof === index && item.rows && <p className="mt-2 text-[11px] text-[#4ADE80]">LHS and RHS match on every row. That's what "logically equivalent" means.</p>}
              </div>
            )}
          </button>
        ))}
      </div>
    </Card>
  );
}

function WorkedExample({ example }) {
  const [step, setStep] = useState(0);
  const revealed = example.steps.slice(0, step);
  const done = step >= example.steps.length;
  return (
    <Card className="p-5">
      <p className="text-white font-heading font-semibold">{example.title}</p>
      <p className="mt-1 text-sm text-[#9C93B3]">Click through each move one at a time and see exactly which law justifies it.</p>
      <div className="mt-4 rounded-xl bg-[#0F0A1A] border border-[#211934] p-4 font-mono text-lg text-[#F4B942]">{example.problem}</div>
      <div className="mt-3 space-y-2">
        {revealed.map((s, index) => (
          <div key={index} className="rounded-lg bg-[#1A1330] border border-[#2A2140] p-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded-full bg-[#7C3AED]/30 text-[#B48CFF] font-medium">{s.law}</span>
              <span className="text-[#E4D9FF] font-mono">Law: {s.lawForm}</span>
            </div>
            <p className="mt-1 text-xs text-[#9C93B3]">{s.cue}</p>
            <p className="mt-2 text-sm text-[#9C93B3]">{s.note}</p>
            <p className="mt-2 font-mono text-white text-base">≡ {s.result}</p>
          </div>
        ))}
      </div>
      {!done ? (
        <button onClick={() => setStep((current) => current + 1)} className="mt-4 px-3 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#A66CFF] text-white text-sm font-medium">
          {step === 0 ? "Show step 1" : `Show step ${step + 1}`}
        </button>
      ) : (
        <div className="mt-4 rounded-lg bg-[#173626]/40 border border-[#255239] p-3">
          <p className="text-[#4ADE80] font-mono text-sm">Simplest form: {example.final}</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">{example.meaning}</p>
          <button onClick={() => setStep(0)} className="mt-3 text-xs inline-flex items-center gap-1 text-[#9C93B3] hover:text-white"><RotateCcw className="w-3.5 h-3.5" /> Restart example</button>
        </div>
      )}
    </Card>
  );
}

function WorkedExamples() {
  return (
    <div>
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">STEP BY STEP</p>
      <h3 className="font-heading text-xl font-semibold text-white">How to actually simplify an expression</h3>
      <p className="mt-1 text-sm text-[#9C93B3] max-w-2xl">Every simplification is the same recipe: spot a pattern from the cheat key, apply exactly one law, write the new expression, and repeat until nothing more can change.</p>
      <div className="mt-4 space-y-4">
        {WORKED_EXAMPLES.map((example) => <WorkedExample key={example.title} example={example} />)}
      </div>
    </div>
  );
}

function LawSprint() {
  const [round, setRound] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);
  const challenge = CHALLENGES[round];

  function choose(index) {
    if (choice !== null) return;
    setChoice(index);
    if (index === challenge.answer) setScore((current) => current + 1);
  }

  function next() {
    if (round === CHALLENGES.length - 1) {
      setComplete(true);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 }, colors: ["#7C3AED", "#A66CFF", "#F4B942", "#4ADE80"] });
      return;
    }
    setRound((current) => current + 1);
    setChoice(null);
  }

  function reset() {
    setRound(0);
    setChoice(null);
    setScore(0);
    setComplete(false);
  }

  return (
    <Card className="p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-white font-heading font-semibold flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#F4B942]" /> Law sprint</p>
          <p className="text-sm text-[#9C93B3] mt-1">Pick the shortcut; get an explanation immediately.</p>
        </div>
        <span className="font-mono text-xs text-[#B48CFF]">{complete ? `${score}/${CHALLENGES.length}` : `Round ${round + 1}/${CHALLENGES.length}`}</span>
      </div>
      {complete ? (
        <div className="mt-5 rounded-xl bg-[#173626]/50 border border-[#255239] p-4">
          <p className="text-[#4ADE80] font-semibold flex items-center gap-2"><Trophy className="w-4 h-4" /> Sprint complete: {score}/{CHALLENGES.length} correct.</p>
          <p className="text-sm text-[#E4D9FF] mt-1">Use the cheat key above any time you need to re-anchor a law.</p>
          <button onClick={reset} className="mt-3 text-sm inline-flex items-center gap-1 text-[#9C93B3] hover:text-white"><RotateCcw className="w-4 h-4" /> Play again</button>
        </div>
      ) : (
        <>
          <p className="mt-5 text-lg text-white font-medium">{challenge.prompt}</p>
          <div className="mt-4 grid gap-2">
            {challenge.options.map((option, index) => {
              const correct = index === challenge.answer;
              const chosen = choice === index;
              return (
                <button
                  key={option}
                  onClick={() => choose(index)}
                  className={`font-mono rounded-lg border px-4 py-3 text-left transition ${
                    choice === null ? "bg-[#0F0A1A] border-[#211934] hover:border-[#7C3AED]" :
                    correct ? "bg-[#173626]/50 border-[#255239] text-[#4ADE80]" :
                    chosen ? "bg-[#3A1C22]/50 border-[#5C2F37] text-[#F87171]" : "bg-[#0F0A1A] border-[#211934] text-[#5B5470]"
                  }`}
                >
                  <span className="mr-2">{choice !== null && correct ? <Check className="inline w-4 h-4" /> : choice !== null && chosen ? <X className="inline w-4 h-4" /> : "○"}</span>{option}
                </button>
              );
            })}
          </div>
          {choice !== null && (
            <div className="mt-4 rounded-lg bg-[#1A1330] border border-[#2A2140] p-3">
              <p className="text-sm text-[#E4D9FF]">{challenge.why}</p>
              <button onClick={next} className="mt-3 px-3 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#A66CFF] text-white text-sm font-medium">
                {round === CHALLENGES.length - 1 ? "Finish sprint" : "Next shortcut"}
              </button>
            </div>
          )}
        </>
      )}
    </Card>
  );
}

export default function EquivalencesSection() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">PROPOSITIONAL EQUIVALENCE</p>
          <h2 className="font-heading text-2xl md:text-3xl font-semibold text-white">Propositional Equivalences</h2>
          <p className="mt-2 text-[#9C93B3] max-w-2xl">Learn what equivalence means, understand the laws, and prove each transformation one named step at a time.</p>
      </div>
        <EquivalenceFoundations />
        <TruthCategories />
        <EquivalenceDefinition />
        <ApplicationsOfEquivalence />
        <EquivalenceLawTable />
        <ConditionalEquivalences />
        <ConditionalTruthTableProof />
      <CheatKey />
      <WorkedExamples />
      <LawSprint />
    </div>
  );
}
