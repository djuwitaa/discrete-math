import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey, ProofExample } from "../shared/Proof";

export default function CasesSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof by cases">
        Split into pieces, prove each.
      </PageHeader>

      <Panel>
        <SectionTitle title="The disjunctive rule">
          The logic: <span className="font-mono text-[#F4B942]">(p₁ ∨ … ∨ pₙ), (p₁→q), …, (pₙ→q) ⊢ q</span>.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          If the cases are exhaustive, at least one pᵢ is true. Since every pᵢ implies q, q must be true. Each case is a separate implication, and
          disjunctive syllogism finishes the argument.
        </p>
      </Panel>

      <CheatKey
        title="Cheat key: cases"
        tagline="Split into pieces, prove each"
        rows={[
          { label: "USE IT WHEN", value: "The statement behaves differently for different kinds of input: even/odd, positive/negative/zero, n < 0 / n = 0 / n > 0." },
          { label: "START WITH", value: "“We consider the possible cases, which cover every possibility.”" },
          { label: "THE CORE MOVE", value: "List the cases p₁ ∨ p₂ ∨ … ∨ pₙ, then prove pᵢ → q for each one." },
          { label: "FINISH WITH", value: "“In every case q holds, therefore q.”" },
          { label: "WATCH OUT", value: "The cases must be exhaustive; a missing case ruins the proof." },
          { label: "IF YOU GET STUCK", value: "Use proof by exhaustion if the domain is finite." },
        ]}
      />

      <ProofExample
        tag="CASES · EXAMPLE"
        claim="For every integer n, n(n + 1) is even."
        proof={[
          { text: "Every integer n is either even or odd. We check both cases." },
          { text: "Case 1: n is even. Then n = 2k, so n(n + 1) = 2k(n + 1), which is even." },
          { text: "Case 2: n is odd. Then n + 1 is even, so n + 1 = 2k." },
          { text: "Then n(n + 1) = n(2k) = 2(nk), which is even." },
          { text: "In both cases n(n + 1) is even." },
        ]}
        strategy={["Split into even and odd — exhaustive.", "Each case reduces to “2 times an integer”.", "Conclusion by the disjunctive rule."]}
      />
    </div>
  );
}
