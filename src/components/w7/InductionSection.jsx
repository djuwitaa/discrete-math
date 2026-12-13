import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey, ProofExample } from "../shared/Proof";

export default function InductionSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof by mathematical induction">
        To prove ∀n ≥ b, P(n): show P(b), then show P(k) → P(k+1).
      </PageHeader>

      <Panel>
        <SectionTitle title="The rule">
          <span className="font-mono text-[#F4B942]">P(1) → P(2) → P(3) → P(4) → P(5) → ⋯</span>
        </SectionTitle>
        <p className="mt-3 font-mono text-sm text-[#F4B942] break-words">P(b) ∧ ∀k (P(k)→P(k+1)) ⟹ ∀n≥b P(n)</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">
          This is modus ponens, applied again and again: P(b), P(b)→P(b+1), so P(b+1), and so on.
        </p>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="text-sm font-semibold text-[#B48CFF]">Basis</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">P(b) is true.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="text-sm font-semibold text-[#B48CFF]">Inductive step</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">For every k ≥ b, if P(k) is true then P(k+1) is true.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#9C93B3]">
          Ladder view: you can stand on the first rung, and from any rung you can climb to the next. So you can reach every rung.
        </p>
      </Panel>

      <Panel>
        <SectionTitle title="Anatomy of an induction proof" />
        <ol className="mt-3 space-y-2">
          {[
            ["State", "Define P(n) and the range n ≥ b."],
            ["Basis", "Verify P(b) directly."],
            ["Hypothesis", "Assume P(k) for an arbitrary k ≥ b."],
            ["Step", "Prove P(k+1), and use P(k) somewhere."],
            ["Conclude", "By induction, P(n) for all n ≥ b."],
          ].map(([a, b], i) => (
            <li key={a} className="flex gap-3">
              <span className="font-mono text-lg text-[#B48CFF] w-6 shrink-0">{i + 1}</span>
              <p className="text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">{a}.</strong> {b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs font-semibold text-[#F87171] tracking-wide">FOUR CLASSIC MISTAKES</p>
        <ul className="mt-1 text-sm text-[#C9BFE3] list-disc pl-5 space-y-1">
          <li>No basis — without P(b) the chain never starts.</li>
          <li>Assuming P(k+1) — circular. Only P(k) is assumed.</li>
          <li>IH never used — then you proved P(k+1) without induction.</li>
          <li>Wrong start — b need not be 1 (see 2ⁿ &gt; n²).</li>
        </ul>
      </Panel>

      <CheatKey
        title="Cheat key: induction (weak & strong)"
        tagline="Domino: the first falls, each one knocks over the next"
        rows={[
          { label: "USE IT WHEN", value: "∀n ≥ b with sums, products, divisibility, inequalities, recursive definitions." },
          { label: "START WITH", value: "“Let P(n) be … We prove P(n) for all n ≥ b by induction.”" },
          { label: "THE CORE MOVE", value: "Basis P(b). Assume P(k) (IH). Rewrite P(k+1) so P(k) appears, then use it." },
          { label: "FINISH WITH", value: "“By the principle of mathematical induction, P(n) holds for all n ≥ b.”" },
          { label: "WATCH OUT", value: "Never skip the basis; never assume P(k+1). b may not be 1. Strong: several bases." },
          { label: "IF YOU GET STUCK", value: "If P(k) is too weak, use strong induction or strengthen P(n)." },
        ]}
      />

      <ProofExample
        tag="INDUCTION · EXAMPLE 1 · SUM OF INTEGERS"
        claim="For all n ≥ 1: 1 + 2 + … + n = n(n+1)/2."
        proof={[
          { text: "Basis (n = 1): left side = 1, right side = 1·2/2 = 1. ✓" },
          { text: "Hypothesis: assume 1 + … + k = k(k+1)/2 for some k ≥ 1." },
          { text: "Step: consider n = k + 1.", formula: "1 + … + k + (k+1) = k(k+1)/2 + (k+1)  ← by IH\n= (k+1)(k/2 + 1) = (k+1)(k+2)/2" },
          { text: "This is P(k+1). By induction, P(n) holds for all n ≥ 1." },
        ]}
        strategy={["P(n): the formula for n.", "Add the next term k+1 to both sides of P(k).", "Simplify to the P(k+1) form."]}
      />

      <ProofExample
        tag="INDUCTION · EXAMPLE 2 · DIVISIBILITY"
        claim="For every integer n ≥ 1, n³ − n is divisible by 3."
        proof={[
          { text: "Basis (n = 1): 1³ − 1 = 0 = 3·0. ✓" },
          { text: "Hypothesis: k³ − k = 3m for some integer m." },
          { text: "Step:", formula: "(k+1)³ − (k+1) = k³ + 3k² + 3k + 1 − k − 1\n= (k³ − k) + 3(k² + k)\n= 3m + 3(k² + k) = 3(m + k² + k)" },
          { text: "Integer times 3, so divisible by 3. By induction, done." },
        ]}
        strategy={["Divisibility means the value equals 3·(integer).", "Expand (k+1)³ and regroup so that k³ − k appears.", "Use IH on that group."]}
      />

      <ProofExample
        tag="INDUCTION · EXAMPLE 3 · THE BASE CASE MATTERS"
        claim="2ⁿ > n² for all n ≥ 5."
        proof={[
          { text: "Basis (n = 5): 32 > 25. ✓" },
          { text: "Hypothesis: 2ᵏ > k², k ≥ 5." },
          { text: "Step:", formula: "2ᵏ⁺¹ = 2·2ᵏ > 2k²" },
          { text: "Need 2k² ≥ (k+1)² = k² + 2k + 1, i.e. k² ≥ 2k + 1. For k ≥ 5: k² ≥ 5k = 2k + 3k ≥ 2k + 15 > 2k + 1. ✓" },
          { text: "So 2ᵏ⁺¹ > (k+1)². By induction, true for all n ≥ 5." },
        ]}
        strategy={["The claim fails at n = 2, 3, 4, so the basis must be n = 5.", "Double both sides, then show 2k² ≥ (k+1)².", "The base case (not 1) matters."]}
        extra={
          <div className="mt-3">
            <DataTable
              rows={[
                ["n", "1", "2", "3", "4", "5", "6"],
                ["2ⁿ", "2", "4", "8", "16", "32", "64"],
                ["n²", "1", "4", "9", "16", "25", "36"],
                ["2ⁿ > n²", "T", "F", "F", "F", "T", "T"],
              ]}
            />
            <p className="mt-2 text-xs text-[#9C93B3]">True at n = 1, false at 2, 3, 4, true again from 5. So the basis must be n = 5.</p>
          </div>
        }
      />

      <Panel>
        <SectionTitle title="Mathematical induction: why it works">
          Induction is an axiom of ℕ, and it is validated via well-ordering.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          <strong className="text-[#E4D9FF]">PMI:</strong> if a set of naturals contains the starting value and is closed under “next”, it is all of ℕ
          (from b onward). As axioms about ℕ, PMI, strong induction and the well-ordering principle (every nonempty set of naturals has a least element)
          are equivalent.
        </p>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Suppose the basis and step hold but P(n) fails for some n. The set of failures is nonempty, so it has a least element m. m &gt; b since P(b)
          holds, so P(m−1) is true. By the inductive step, P(m) is true. This contradicts m being a failure.
        </p>
        <p className="mt-3 text-sm text-[#9C93B3]">Induction is itself justified by contradiction.</p>
      </Panel>

    </div>
  );
}
