import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { CodeBlock } from "../shared/CodeBlock";
import { PageHeader, CheatKey } from "../shared/Proof";

const SEQUENCE = "sequence";
const SUM = "sum";

const TONES = {
  [SEQUENCE]: {
    border: "border-[#7C3AED]/50",
    soft: "border-[#7C3AED]/40",
    wash: "bg-[#7C3AED]/10",
    badge: "border-[#7C3AED]/50 bg-[#7C3AED]/20 text-[#D8CCFF]",
    label: "text-[#C4B5FD]",
    formula: "text-[#E4D9FF]",
  },
  [SUM]: {
    border: "border-[#F4B942]/50",
    soft: "border-[#F4B942]/40",
    wash: "bg-[#F4B942]/10",
    badge: "border-[#F4B942]/50 bg-[#F4B942]/15 text-[#F4B942]",
    label: "text-[#F4B942]",
    formula: "text-[#F4B942]",
  },
};

function PartBanner({ id, tag, title, blurb, kind }) {
  const t = TONES[kind];
  return (
    <div id={id} className={`scroll-mt-28 rounded-2xl border ${t.border} ${t.wash} p-4 sm:p-5`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide ${t.badge}`}>{tag}</span>
        <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">{title}</h3>
      </div>
      <p className="mt-2 max-w-3xl text-sm text-[#C9BFE3]">{blurb}</p>
    </div>
  );
}

// Textbook-style summation sign: upper and lower limits sit above and below Σ.
function Sum({ from, to, children }) {
  return (
    <span className="inline-flex items-center">
      <span className="inline-flex flex-col items-center leading-none">
        <span className="text-[0.55em] font-semibold">{to}</span>
        <span className="text-[1.25em] leading-none">∑</span>
        <span className="text-[0.55em] font-semibold">{from}</span>
      </span>
      <span className="ml-1.5">{children}</span>
    </span>
  );
}

// A compact stacked fraction that scales with the surrounding formula.
function Frac({ top, bottom }) {
  return (
    <span className="inline-flex flex-col items-center text-[0.82em] leading-tight">
      <span className="border-b border-current px-1 pb-0.5">{top}</span>
      <span className="px-1 pt-0.5">{bottom}</span>
    </span>
  );
}

// Tall square brackets, so a stacked fraction can be grouped textbook-style.
function Bracket({ children }) {
  return (
    <span className="inline-flex items-stretch gap-1">
      <span className="w-1.5 rounded-l-sm border-y-2 border-l-2 border-current" />
      <span className="inline-flex items-center">{children}</span>
      <span className="w-1.5 rounded-r-sm border-y-2 border-r-2 border-current" />
    </span>
  );
}

function FormulaCard({ label, note, kind = SUM, size = "lg", children }) {
  const t = TONES[kind];
  const sizeClass = size === "xl" ? "text-xl sm:text-2xl 2xl:text-3xl" : "text-xl sm:text-2xl";
  return (
    <div className={`min-w-0 rounded-xl border ${t.soft} bg-[#0F0A1A] p-4`}>
      <p className={`text-[11px] font-semibold tracking-wide ${t.label}`}>{label}</p>
      <div className={`scroll-thin mt-3 overflow-x-auto pb-1 font-mono ${sizeClass} ${t.formula}`}>
        <div className="inline-flex min-w-max items-center">{children}</div>
      </div>
      {note && <p className="mt-2 text-xs text-[#9C93B3]">{note}</p>}
    </div>
  );
}

function ExampleCard({ tag, kind = SUM, question, solution, answer }) {
  const t = TONES[kind];
  return (
    <div className="min-w-0 rounded-xl border border-[#211934] bg-[#0F0A1A] p-4">
      <p className={`text-xs font-mono ${t.label}`}>{tag}</p>
      <p className="mt-2 text-sm text-[#E4D9FF]">{question}</p>
      <div className="mt-3 rounded-lg border border-[#2A2140] bg-[#130E20] p-3">
        <p className="text-[11px] font-semibold tracking-wide text-[#9C93B3]">SOLUTION</p>
        <div className="mt-1 space-y-1 font-mono text-sm text-[#C9BFE3]">
          {solution.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      </div>
      {answer && <p className="mt-2 font-mono text-sm text-[#4ADE80]">{answer}</p>}
    </div>
  );
}

function CompareCard({ title, kind, rows }) {
  const t = TONES[kind];
  return (
    <div className={`rounded-xl border ${t.soft} bg-[#0F0A1A] p-3`}>
      <p className={`text-[11px] font-semibold tracking-wide ${t.label}`}>{title}</p>
      <dl className="mt-2 space-y-2 text-sm">
        {rows.map(([label, value, mono]) => (
          <div key={label} className="grid grid-cols-[4.5rem_1fr] gap-2">
            <dt className="text-[#9C93B3]">{label}</dt>
            <dd className={`${mono ? "font-mono" : ""} ${t.formula}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function SequencesSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="Sequences & sums">
        A sequence is an ordered list of terms. A sum is one number obtained by adding those terms. This tab keeps the two ideas visually separate: Part A is the sequence, Part B is the sum.
      </PageHeader>

      <Panel>
        <SectionTitle title="One tab, two different objects">
          Read this first. A sequence answers “what is the nth term?”. A sum answers “what is the total?”. They use different notation and different formulas.
        </SectionTitle>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#7C3AED]/50 bg-[#7C3AED]/10 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-[#C4B5FD]">SEQUENCE</p>
              <span className="rounded-full border border-[#7C3AED]/50 bg-[#0F0A1A] px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">PART A</span>
            </div>
            <p className="mt-2 font-heading text-lg text-white">An ordered list of terms</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">A sequence is a function on ℕ. The output is one term at a time: aₙ.</p>
            <div className="scroll-thin mt-3 overflow-x-auto rounded-lg border border-[#2A2140] bg-[#0F0A1A] p-3 font-mono text-lg text-[#E4D9FF] sm:text-2xl">
              <span className="inline-block min-w-max">a : ℕ → ℝ, &nbsp; n ↦ aₙ</span>
            </div>
            <p className="mt-2 text-sm text-[#C9BFE3]">Example: <span className="font-mono text-[#E4D9FF]">aₙ = 3n + 2</span> gives <span className="font-mono text-[#E4D9FF]">2, 5, 8, 11, …</span></p>
          </div>
          <div className="rounded-2xl border border-[#F4B942]/50 bg-[#F4B942]/10 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-[#F4B942]">SUM</p>
              <span className="rounded-full border border-[#F4B942]/50 bg-[#0F0A1A] px-2 py-0.5 font-mono text-[10px] text-[#F4B942]">PART B</span>
            </div>
            <p className="mt-2 font-heading text-lg text-white">One total of terms</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">A sum adds consecutive terms. The output is one number, not a list.</p>
            <div className="scroll-thin mt-3 overflow-x-auto rounded-lg border border-[#2A2140] bg-[#0F0A1A] p-3 font-mono text-lg text-[#F4B942] sm:text-2xl">
              <span className="inline-flex min-w-max items-center">
                <Sum from="i = 0" to="n">aᵢ</Sum>
                <span className="mx-2">=</span>
                <span>a₀ + a₁ + ⋯ + aₙ</span>
              </span>
            </div>
            <p className="mt-2 text-sm text-[#C9BFE3]">Example: for <span className="font-mono text-[#F4B942]">aᵢ = 3i + 2</span>, <span className="font-mono text-[#F4B942]">∑ᵢ₌₀³ aᵢ = 2 + 5 + 8 + 11 = 26</span>.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <CompareCard
            title="SEQUENCE · PART A"
            kind={SEQUENCE}
            rows={[
              ["What", "An ordered list of terms"],
              ["Notation", "a₀, a₁, a₂, … or (aₙ)", true],
              ["Example", "2, 5, 8, 11, …", true],
              ["Ask", "\"Find a₁₀\""],
            ]}
          />
          <CompareCard
            title="SUM · PART B"
            kind={SUM}
            rows={[
              ["What", "One total obtained by adding terms"],
              ["Notation", "∑ᵢ₌ₘⁿ aᵢ", true],
              ["Example", "2 + 5 + 8 + 11 = 26", true],
              ["Ask", "\"Find the total\""],
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">If the answer is a term, you are in Part A. If the answer is a total, you are in Part B.</p>
      </Panel>

      <PartBanner
        id="part-sequences"
        tag="PART A · SEQUENCE"
        title="The list itself"
        blurb="Definitions, closed forms, recurrences, and sequence examples. Nothing in this part is added up."
        kind={SEQUENCE}
      />

      <Panel className="border-l-4 border-l-[#7C3AED]/70">
        <SectionTitle title="Definition: a sequence is a function on ℕ">
          A sequence assigns exactly one real number to each index. The index set is usually ℕ = {"{0, 1, 2, …}"} or ℕ⁺ = {"{1, 2, 3, …}"}.
        </SectionTitle>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <FormulaCard label="FUNCTION VIEW" kind={SEQUENCE} size="xl">a : ℕ → ℝ, &nbsp; n ↦ aₙ</FormulaCard>
          <FormulaCard label="LIST VIEW" kind={SEQUENCE} size="xl">(aₙ) = a₀, a₁, a₂, a₃, …</FormulaCard>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          aₙ is the term in position n. The sequence is the whole list, not the single number aₙ. Two sequences are equal only when every corresponding term is equal.
        </p>
      </Panel>

      <Panel className="border-l-4 border-l-[#7C3AED]/70">
        <SectionTitle title="Arithmetic and geometric sequences">
          Read d and r from the list. Arithmetic adds d each step; geometric multiplies by r each step. The indexing convention changes the formula, not the sequence.
        </SectionTitle>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <FormulaCard label="ARITHMETIC · ONE-BASED" kind={SEQUENCE} size="xl" note="common difference d = aₙ − aₙ₋₁">aₙ = a₁ + (n − 1)d</FormulaCard>
          <FormulaCard label="GEOMETRIC · ONE-BASED" kind={SEQUENCE} size="xl" note="common ratio r = aₙ / aₙ₋₁, provided aₙ₋₁ ≠ 0">aₙ = a₁ · rⁿ⁻¹</FormulaCard>
          <FormulaCard label="ARITHMETIC · ZERO-BASED" kind={SEQUENCE}>aₙ = a₀ + n·d</FormulaCard>
          <FormulaCard label="GEOMETRIC · ZERO-BASED" kind={SEQUENCE}>aₙ = a₀ · rⁿ</FormulaCard>
        </div>
        <div className="mt-3 space-y-1 text-sm text-[#C9BFE3]">
          <p>Arithmetic example: <span className="font-mono text-[#E4D9FF]">2, 5, 8, 11, …</span> has a₁ = 2 and d = 3, so <span className="font-mono text-[#E4D9FF]">aₙ = 2 + 3(n − 1) = 3n − 1</span>.</p>
          <p>Geometric example: <span className="font-mono text-[#E4D9FF]">3, 6, 12, 24, …</span> has a₁ = 3 and r = 2, so <span className="font-mono text-[#E4D9FF]">aₙ = 3·2ⁿ⁻¹</span>.</p>
        </div>
      </Panel>

      <Panel className="border-l-4 border-l-[#7C3AED]/70">
        <SectionTitle title="The same list under two indexing conventions" />
        <DataTable
          rows={[
            ["List", "Zero-based (n = 0, 1, 2, …)", "One-based (n = 1, 2, 3, …)"],
            ["2, 5, 8, 11, …", "aₙ = 2 + 3n", "aₙ = 3n − 1"],
            ["3, 6, 12, 24, …", "aₙ = 3·2ⁿ", "aₙ = 3·2ⁿ⁻¹"],
          ]}
          caption="Both columns describe exactly the same sequence. Match the convention used by the question before substituting n."
        />
      </Panel>

      <Panel className="border-l-4 border-l-[#7C3AED]/70">
        <SectionTitle title="Recurrence vs closed form">
          A recurrence gives the next term from previous terms, so it needs starting values. A closed form computes aₙ directly from n.
        </SectionTitle>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <FormulaCard label="RECURRENCE · ARITHMETIC" kind={SEQUENCE}>aₙ = aₙ₋₁ + d, &nbsp; a₁ given</FormulaCard>
          <FormulaCard label="CLOSED FORM · ARITHMETIC" kind={SEQUENCE}>aₙ = a₁ + (n − 1)d</FormulaCard>
          <FormulaCard label="RECURRENCE · FIBONACCI" kind={SEQUENCE}>Fₙ = Fₙ₋₁ + Fₙ₋₂, &nbsp; F₁ = F₂ = 1</FormulaCard>
          <FormulaCard label="CLOSED FORM · GEOMETRIC" kind={SEQUENCE}>aₙ = a₁ · rⁿ⁻¹</FormulaCard>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Fibonacci: <span className="font-mono text-[#E4D9FF]">1, 1, 2, 3, 5, 8, 13, …</span> Each term after the first two is the sum of the previous two. A closed form exists (Binet's formula), but the recurrence is usually enough for the exam.
        </p>
        <div className="mt-3"><CodeBlock title="python: recurrence vs closed form" code={`def fib(n):\n    a, b = 1, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return a\n\nprint([fib(n) for n in range(1, 8)])  # [1, 1, 2, 3, 5, 8, 13]`} /></div>
      </Panel>

      <Panel className="border-l-4 border-l-[#7C3AED]/70">
        <SectionTitle title="Sequence examples">
          Use the closed form for the requested index. List terms only when the question asks for a list.
        </SectionTitle>
        <div className="mt-4 grid gap-3 xl:grid-cols-2">
          <ExampleCard
            tag="EXAMPLE 1 · ARITHMETIC"
            kind={SEQUENCE}
            question="For aₙ = 3n − 2 with n ≥ 1, list a₁ through a₅ and find a₁₀."
            solution={["a₁ = 3(1) − 2 = 1", "a₂ = 4, a₃ = 7, a₄ = 10, a₅ = 13", "a₁₀ = 3(10) − 2 = 28"]}
            answer="1, 4, 7, 10, 13;  a₁₀ = 28"
          />
          <ExampleCard
            tag="EXAMPLE 2 · GEOMETRIC"
            kind={SEQUENCE}
            question="A geometric sequence has a₁ = 3 and r = 2. Find aₙ and a₈."
            solution={["aₙ = a₁ · rⁿ⁻¹ = 3·2ⁿ⁻¹", "a₈ = 3·2⁷ = 3·128 = 384"]}
            answer="aₙ = 3·2ⁿ⁻¹;  a₈ = 384"
          />
          <ExampleCard
            tag="EXAMPLE 3 · RECURRENCE"
            kind={SEQUENCE}
            question="a₁ = 5 and aₙ = aₙ₋₁ + 4. Find a₅ and a closed form for aₙ."
            solution={["a₂ = 9, a₃ = 13, a₄ = 17, a₅ = 21", "the list is arithmetic with a₁ = 5 and d = 4", "aₙ = 5 + 4(n − 1) = 4n + 1"]}
            answer="a₅ = 21;  aₙ = 4n + 1"
          />
        </div>
      </Panel>

      <div className="flex items-center gap-3 py-1" aria-hidden="true">
        <div className="h-px flex-1 bg-[#2A2140]" />
        <span className="font-mono text-[10px] tracking-widest text-[#5B5470]">PART A ENDS · PART B BEGINS</span>
        <div className="h-px flex-1 bg-[#2A2140]" />
      </div>

      <PartBanner
        id="part-sums"
        tag="PART B · SUM"
        title="The total of a list"
        blurb="Summation notation, textbook closed forms, and worked sum examples. Everything here collapses a list into one number."
        kind={SUM}
      />

      <Panel className="border-l-4 border-l-[#F4B942]/70">
        <SectionTitle title="Definition: a sum adds consecutive terms">
          A finite sum (also called a finite series) is one number obtained by adding terms aᵢ from i = m to i = n. The index is a dummy variable: renaming it does not change the value.
        </SectionTitle>
        <div className="mt-4">
          <FormulaCard label="FINITE SUM · TEXTBOOK FORM" kind={SUM} size="xl">
            <Sum from="i = m" to="n">aᵢ</Sum>
            <span className="mx-2">=</span>
            <span>aₘ + aₘ₊₁ + ⋯ + aₙ</span>
          </FormulaCard>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-[#211934] bg-[#0F0A1A] p-3">
            <p className="text-[10px] font-semibold tracking-wide text-[#9C93B3]">LOWER LIMIT</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">i = m is the first index used.</p>
          </div>
          <div className="rounded-lg border border-[#211934] bg-[#0F0A1A] p-3">
            <p className="text-[10px] font-semibold tracking-wide text-[#9C93B3]">UPPER LIMIT</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">i = n is the last index used.</p>
          </div>
          <div className="rounded-lg border border-[#211934] bg-[#0F0A1A] p-3">
            <p className="text-[10px] font-semibold tracking-wide text-[#9C93B3]">NUMBER OF TERMS</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">n − m + 1, not n − m.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          The sum is not the sequence. <span className="font-mono text-[#F4B942]">a₀, a₁, a₂, …</span> is a list; <span className="font-mono text-[#F4B942]">a₀ + a₁ + a₂ + ⋯</span> is one total. Also note: <span className="font-mono text-[#F4B942]">∑ᵢ₌₁ⁿ i = ∑ₖ₌₁ⁿ k</span>; the index name is irrelevant.
        </p>
      </Panel>

      <Panel className="border-l-4 border-l-[#F4B942]/70">
        <SectionTitle title="Textbook summation formulas">
          These are the standard closed forms. Check the index range and the condition on r before substituting.
        </SectionTitle>
        <div className="mt-4 grid gap-3 xl:grid-cols-2">
          <FormulaCard label="SUM OF FIRST n INTEGERS" kind={SUM} size="xl" note="Gauss pairing; n ≥ 1">
            <Sum from="i = 1" to="n">i</Sum>
            <span className="mx-2">=</span>
            <Frac top="n(n + 1)" bottom="2" />
          </FormulaCard>
          <FormulaCard label="SUM OF FIRST n SQUARES" kind={SUM} size="xl" note="n ≥ 1">
            <Sum from="i = 1" to="n">i²</Sum>
            <span className="mx-2">=</span>
            <Frac top="n(n + 1)(2n + 1)" bottom="6" />
          </FormulaCard>
          <FormulaCard label="SUM OF FIRST n CUBES" kind={SUM} size="xl" note="the square of the integer sum; n ≥ 1">
            <Sum from="i = 1" to="n">i³</Sum>
            <span className="mx-2">=</span>
            <span className="inline-flex items-start">
              <Bracket>
                <Frac top="n(n + 1)" bottom="2" />
              </Bracket>
              <span className="ml-0.5 text-[0.6em] leading-none">2</span>
            </span>
          </FormulaCard>
          <FormulaCard label="FINITE GEOMETRIC SUM" kind={SUM} size="xl" note="r ≠ 1; if r = 1 the sum is n + 1 terms of 1">
            <Sum from="i = 0" to="n">rⁱ</Sum>
            <span className="mx-2">=</span>
            <Frac top="1 − rⁿ⁺¹" bottom="1 − r" />
          </FormulaCard>
          <FormulaCard label="SCALED GEOMETRIC SUM" kind={SUM} size="xl" note="first term a, ratio r ≠ 1">
            <span className="mr-1">a</span>
            <Sum from="i = 0" to="n">rⁱ</Sum>
            <span className="mx-2">=</span>
            <span className="mr-1">a</span>
            <Frac top="1 − rⁿ⁺¹" bottom="1 − r" />
          </FormulaCard>
          <FormulaCard label="POWERS OF 2" kind={SUM} size="xl" note="the geometric sum with r = 2 and a = 1">
            <Sum from="i = 0" to="n">2ⁱ</Sum>
            <span className="mx-2">=</span>
            <span>2ⁿ⁺¹ − 1</span>
          </FormulaCard>
          <FormulaCard label="ARITHMETIC SERIES" kind={SUM} size="xl" note="Sₙ = ∑ᵢ₌₁ⁿ [a₁ + (i − 1)d] = n/2 [2a₁ + (n − 1)d]; aₙ is the last term.">
            <span>Sₙ</span>
            <span className="mx-2">=</span>
            <Frac top="n(a₁ + aₙ)" bottom="2" />
          </FormulaCard>
          <FormulaCard label="CONSTANT SUM" kind={SUM} size="xl" note="Linearity: ∑(αaᵢ + βbᵢ) = α∑aᵢ + β∑bᵢ.">
            <Sum from="i = 1" to="n">c</Sum>
            <span className="mx-2">=</span>
            <span>cn</span>
          </FormulaCard>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          In every formula above, the number of terms is <span className="font-mono text-[#F4B942]">n − m + 1</span> when the index runs from m to n. For example, i = 0 to n has n + 1 terms, not n.
        </p>
      </Panel>

      <Panel className="border-l-4 border-l-[#F4B942]/70">
        <SectionTitle title="Sum examples">
          Substitute into the closed form first. Expand the sum only when you want to check the answer.
        </SectionTitle>
        <div className="mt-4 grid gap-3 xl:grid-cols-2">
          <ExampleCard
            tag="EXAMPLE 1 · GAUSS"
            kind={SUM}
            question="Find ∑ᵢ₌₁¹⁰⁰ i."
            solution={["∑ᵢ₌₁¹⁰⁰ i = 100·101/2", "= 50·101 = 5050"]}
            answer="5050"
          />
          <ExampleCard
            tag="EXAMPLE 2 · SQUARES"
            kind={SUM}
            question="Find ∑ᵢ₌₁⁴ i²."
            solution={["∑ᵢ₌₁⁴ i² = 4·5·9/6", "= 180/6 = 30"]}
            answer="30"
          />
          <ExampleCard
            tag="EXAMPLE 3 · GEOMETRIC"
            kind={SUM}
            question="Find ∑ᵢ₌₀⁵ 3·2ⁱ."
            solution={["a = 3, r = 2, n = 5", "∑ = 3(2⁶ − 1)/(2 − 1)", "= 3(64 − 1) = 189"]}
            answer="189"
          />
          <ExampleCard
            tag="EXAMPLE 4 · LINEARITY"
            kind={SUM}
            question="Find ∑ᵢ₌₁¹⁰ (3i − 2)."
            solution={["= 3∑ᵢ₌₁¹⁰ i − ∑ᵢ₌₁¹⁰ 2", "= 3(10·11/2) − 2·10", "= 165 − 20 = 145"]}
            answer="145"
          />
          <ExampleCard
            tag="EXAMPLE 5 · ARITHMETIC SERIES"
            kind={SUM}
            question="Find 2 + 5 + 8 + ⋯ + 29."
            solution={["a₁ = 2, d = 3, and the last term is 29", "29 = 2 + 3(n − 1) ⇒ n = 10", "S = 10(2 + 29)/2 = 5·31 = 155"]}
            answer="155"
          />
        </div>
      </Panel>

      <Panel className="border-l-4 border-l-[#F4B942]/70">
        <SectionTitle title="Why ∑ᵢ₌₁ⁿ i = n(n + 1)/2: Gauss's pairing">
          Write the sum forwards and backwards. Every column adds to n + 1, and there are n columns.
        </SectionTitle>
        <div className="mt-3 space-y-1 rounded-xl border border-[#211934] bg-[#0F0A1A] p-4 font-mono text-base text-[#F4B942] sm:text-lg">
          <p>S = 1 + 2 + ⋯ + n</p>
          <p>S = n + (n − 1) + ⋯ + 1</p>
          <p>2S = (n + 1) + (n + 1) + ⋯ + (n + 1) = n(n + 1)</p>
          <p>S = n(n + 1)/2</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          For n = 6: S = 6·7/2 = 21. Check: 1 + 2 + 3 + 4 + 5 + 6 = 21. This is the same formula with the summation limits made explicit.
        </p>
      </Panel>

      <Panel className="border-l-4 border-l-[#F4B942]/70">
        <SectionTitle title="Why the geometric formula works">
          Multiply the sum by r and subtract. The middle terms cancel.
        </SectionTitle>
        <div className="mt-3 space-y-1 rounded-xl border border-[#211934] bg-[#0F0A1A] p-4 font-mono text-base text-[#F4B942] sm:text-lg">
          <p>S = 1 + r + r² + ⋯ + rⁿ</p>
          <p>rS = r + r² + ⋯ + rⁿ + rⁿ⁺¹</p>
          <p>(1 − r)S = 1 − rⁿ⁺¹</p>
          <p>S = (1 − rⁿ⁺¹)/(1 − r), &nbsp; r ≠ 1</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          With first term a, multiply the whole formula by a. For r = 2: 1 + 2 + 4 + ⋯ + 2ⁿ = 2ⁿ⁺¹ − 1. In binary, 1111₂ = 15 = 2⁴ − 1; a byte holds values 0 to 2⁸ − 1 = 255.
        </p>
      </Panel>

      <Panel className="border-l-4 border-l-[#F4B942]/70">
        <SectionTitle title="Sequence or sum? Decide before you calculate." />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-3">
            <p className="font-mono text-sm text-[#E4D9FF]">3, 6, 9, 12</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Sequence: an ordered list. If asked for a₄, the answer is 12.</p>
          </div>
          <div className="rounded-lg border border-[#F4B942]/40 bg-[#F4B942]/10 p-3">
            <p className="font-mono text-sm text-[#F4B942]">3 + 6 + 9 + 12</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Sum: one total. The answer is 30.</p>
          </div>
          <div className="rounded-lg border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-3">
            <p className="font-mono text-sm text-[#E4D9FF]">aₙ = 3n</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Sequence formula. It produces terms, one index at a time.</p>
          </div>
          <div className="rounded-lg border border-[#F4B942]/40 bg-[#F4B942]/10 p-3">
            <p className="font-mono text-sm text-[#F4B942]">∑ᵢ₌₁⁴ 3i</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Sum formula. It collapses the four terms into one number.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          If the question says “find the nth term”, use Part A. If it says “find the sum”, use Part B. When in doubt, look for a Σ sign or a plus sign between terms.
        </p>
      </Panel>

      <Panel className="border-l-4 border-l-[#5B5470]/70">
        <SectionTitle title="Bonus: infinite sequences and countable sets">
          An infinite sequence can list a whole set. A set is countable if some sequence lists every element exactly once.
        </SectionTitle>
        <div className="mt-3 space-y-3 text-sm text-[#C9BFE3]">
          <div className="rounded-lg border border-[#211934] bg-[#0F0A1A] p-3">
            <p className="font-semibold text-[#B48CFF]">Evens</p>
            <p className="mt-1">f(n) = 2n is a bijection ℕ → E. So |ℕ| = |E|: a part can be as large as the whole.</p>
          </div>
          <div className="rounded-lg border border-[#211934] bg-[#0F0A1A] p-3">
            <p className="font-semibold text-[#B48CFF]">Integers</p>
            <p className="mt-1">f(n) = (n + 1)/2 if n is odd, −n/2 if n is even. This lists ℤ as 0, 1, −1, 2, −2, 3, −3, … So |ℕ| = |ℤ|.</p>
          </div>
          <div className="rounded-lg border border-[#F87171]/40 bg-[#0F0A1A] p-3">
            <p className="font-semibold text-[#F87171]">Beyond</p>
            <p className="mt-1">ℚ is countable too. ℝ is not: Cantor's diagonal argument (1891).</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Bijection with ℕ means the elements can be listed in a sequence.</p>
      </Panel>

      <CheatKey
        title="Cheat key: sequences & sums"
        tagline=""
        rows={[
          { label: "SEQUENCE", value: "a : ℕ → ℝ; aₙ is the nth term. Arithmetic: aₙ = a₁ + (n − 1)d. Geometric: aₙ = a₁rⁿ⁻¹. A recurrence needs a starting value." },
          { label: "SUM", value: "∑ᵢ₌ₘⁿ aᵢ = aₘ + ... + aₙ is one number. The limits matter; the number of terms is n − m + 1." },
          { label: "CORE SUMS", value: "∑ᵢ₌₁ⁿ i = n(n+1)/2. ∑ᵢ₌₁ⁿ i² = n(n+1)(2n+1)/6. ∑ᵢ₌₁ⁿ i³ = [n(n+1)/2]²." },
          { label: "GEOMETRIC", value: "∑ᵢ₌₀ⁿ rⁱ = (1 − rⁿ⁺¹)/(1 − r), r ≠ 1. ∑ᵢ₌₀ⁿ a rⁱ = a(1 − rⁿ⁺¹)/(1 − r). ∑ᵢ₌₀ⁿ 2ⁱ = 2ⁿ⁺¹ − 1." },
          { label: "ARITHMETIC SERIES", value: "∑ᵢ₌₁ⁿ [a₁ + (i−1)d] = n/2 [2a₁ + (n−1)d] = n(a₁ + aₙ)/2." },
          { label: "TRAPS", value: "A sequence is a list; a sum is a total. i = 0..n has n + 1 terms. The geometric formula fails at r = 1. Match zero-based vs one-based indexing." },
        ]}
      />
    </div>
  );
}

