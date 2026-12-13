import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { CodeBlock } from "../shared/CodeBlock";
import { PageHeader, CheatKey } from "../shared/Proof";

export default function SequencesSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="Sequences & sums">
        A sequence is a function on ℕ, and a sum adds its terms up.
      </PageHeader>

      <Panel>
        <SectionTitle title="A sequence is a function on ℕ">
          <span className="font-mono text-[#F4B942]">a : ℕ → ℝ</span>, written a₀, a₁, a₂, …, where aₙ means a(n).
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: aₙ = 2 + 3n gives 2, 5, 8, 11, 14, 17, … The formula is the rule of the function; the list is its output column.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Separate dots, not a line. The domain is ℕ, so there is nothing between n = 2 and n = 3.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Arithmetic vs geometric sequences" />
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">Arithmetic</p>
            <p className="mt-1 font-mono text-[#F4B942]">aₙ = a₀ + n·d</p>
            <p className="mt-1 text-[#C9BFE3]">Add the same d each step: 2, 5, 8, 11, … (d = 3). Linear growth.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">Geometric</p>
            <p className="mt-1 font-mono text-[#F4B942]">aₙ = a₀ · rⁿ</p>
            <p className="mt-1 text-[#C9BFE3]">Multiply by the same r each step: 3, 6, 12, 24, … (r = 2). Exponential growth.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Spot the type: subtract neighbouring terms. Constant? Arithmetic. Divide them. Constant? Geometric. Neither? Look for another rule.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Sequence indexing: zero-based vs one-based" />
        <DataTable
          rows={[
            ["Aspect", "Zero-based", "One-based"],
            ["Starting index", "0", "1"],
            ["Arithmetic formula", "aₙ = a₀ + n·d", "aₙ = a₁ + (n − 1)·d"],
            ["Geometric formula", "aₙ = a₀ · rⁿ", "aₙ = a₁ · r⁽ⁿ⁻¹⁾"],
            ["Common usage", "Programming, algorithms", "Traditional maths"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Both index systems represent the same sequence. The only difference is where the counting starts. Always match the formula to the indexing system used in the question.
        </p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Example: 5, 9, 13, 17, … one-based, a₁ = 5, d = 4, so a₁₀ = 5 + (10 − 1)·4 = 41. Zero-based, a₀ = 4, d = 3, so a₅ = 4 + 5·3 = 19.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Defining a sequence by recurrence">
          <span className="font-mono text-[#F4B942]">Fₙ = Fₙ₋₁ + Fₙ₋₂</span> with F₁ = 1, F₂ = 1 gives 1, 1, 2, 3, 5, 8, 13, 21, …
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm text-[#C9BFE3]">
            <p className="font-semibold text-[#B48CFF]">Recursive (rule + start)</p>
            <p className="mt-1 font-mono text-[#F4B942]">aₙ = aₙ₋₁ + 3, a₀ = 2</p>
            <p className="mt-1 font-mono text-[#F4B942]">aₙ = 2·aₙ₋₁, a₀ = 3</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm text-[#C9BFE3]">
            <p className="font-semibold text-[#B48CFF]">Explicit (closed form)</p>
            <p className="mt-1 font-mono text-[#F4B942]">aₙ = 2 + 3n</p>
            <p className="mt-1 font-mono text-[#F4B942]">aₙ = 3·2ⁿ</p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Recursive jumps step by step; explicit jumps straight to any term (a₁₀ = 3072 with no loop).</p>
        <div className="mt-3"><CodeBlock title="python: fibonacci" code={`def fib(n):\n    a, b = 1, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return a\n\nprint(fib(7))   # 13`} /></div>
      </Panel>

      <Panel>
        <SectionTitle title="Summation notation: reading Σ">
          <span className="font-mono text-[#F4B942]">Σ i² for i = 1 to 5</span> = 1 + 4 + 9 + 16 + 25 = 55.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm text-[#C9BFE3]">
          <p><span className="font-mono text-[#F4B942]">lower limit</span> = where to start, <span className="font-mono text-[#F4B942]">upper limit</span> = where to stop, <span className="font-mono text-[#F4B942]">index i</span> = counts from 1 to 5, <span className="font-mono text-[#F4B942]">body i²</span> = what to add each time.</p>
        </div>
        <div className="mt-3"><CodeBlock title="python: the same sum" code={`total = 0\nfor i in range(1, 6):    # i = 1 .. 5\n    total += i ** 2\nprint(total)             # 55`} /></div>
      </Panel>

      <Panel>
        <SectionTitle title="Why Σ i = n(n+1)/2: Gauss's pairing">
          Write the sum twice, the second time backwards. Every column adds to n + 1, and there are n columns.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942]">
          <p>S = 1 + 2 + 3 + 4 + 5 + 6</p>
          <p>S = 6 + 5 + 4 + 3 + 2 + 1</p>
          <p>2S = 7 + 7 + 7 + 7 + 7 + 7 = 6·7 = 42</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Halve it: 2S = n(n + 1), so S = n(n + 1)/2 = 6·7/2 = 21. Induction proved this formula; the picture shows why it is true.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Geometric sums and powers of 2">
          1 + 2 + 4 + 8 = 15, one short of 16.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942] space-y-1">
          <p>Σ 2ⁱ = 2ⁿ⁺¹ − 1,  i runs from 0 to n</p>
          <p>Σ a·rⁱ = a(rⁿ⁺¹ − 1)/(r − 1),  i runs from 0 to n, r ≠ 1</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">In binary: 1111₂ = 15 = 2⁴ − 1. A byte (8 bits) holds values 0 to 2⁸ − 1 = 255.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Worked: 1 + 3 + 9 + 27 + 81 + 243 = (3⁶ − 1)/(3 − 1) = 728/2 = 364.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Counting infinity: countable sets">
          A set is countable if it can be paired one-to-one with ℕ.
        </SectionTitle>
        <div className="mt-3 space-y-3 text-sm text-[#C9BFE3]">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">Evens</p>
            <p className="mt-1">f(n) = 2n is a bijection ℕ → E. So |ℕ| = |E|: a part can be as large as the whole.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">Integers</p>
            <p className="mt-1">f(n) = (n+1)/2 if n is odd, −n/2 if n is even. This lists ℤ as 0, 1, −1, 2, −2, 3, −3, … So |ℕ| = |ℤ|.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3">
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
          { label: "SEQUENCES", value: "a : ℕ → ℝ. Arithmetic: aₙ = a₀ + n·d. Geometric: aₙ = a₀ · rⁿ. Recurrence: aₙ = aₙ₋₁ + d. Fibonacci: Fₙ = Fₙ₋₁ + Fₙ₋₂ (needs 2 start values)." },
          { label: "SUMS", value: "Σ i = n(n+1)/2 (Gauss). Σ i² = n(n+1)(2n+1)/6. Σ rⁱ = (rⁿ⁺¹ − 1)/(r − 1) for r ≠ 1. Σ 2ⁱ = 2ⁿ⁺¹ − 1." },
          { label: "LINEARITY", value: "Σ (c·aᵢ + bᵢ) = c·Σaᵢ + Σbᵢ." },
          { label: "CARDINALITY", value: "countable ⇔ bijection with ℕ. |ℕ| = |E| = |ℤ|. ℝ is uncountable (Cantor diagonal)." },
          { label: "TRAPS", value: "Off by one: i = 0..n has n + 1 terms. r = 1 breaks the geometric formula. Zero-based and one-based indexing differ." },
        ]}
      />
    </div>
  );
}


