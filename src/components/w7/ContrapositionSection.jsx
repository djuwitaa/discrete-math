import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey, ProofExample } from "../shared/Proof";

export default function ContrapositionSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof by contraposition">
        To prove p → q: instead prove ¬q → ¬p (they are equivalent).
      </PageHeader>

      <Panel>
        <SectionTitle title="Why it works">The last two columns match in every row: proving one proves the other.</SectionTitle>
        <DataTable
          rows={[
            ["p", "q", "p → q", "¬q → ¬p"],
            ["T", "T", "T", "T"],
            ["T", "F", "F", "F"],
            ["F", "T", "T", "T"],
            ["F", "F", "T", "T"],
          ]}
        />
        <ol className="mt-4 space-y-3">
          {[
            ["Assume ¬q", "Take the negation of the conclusion as your starting premise."],
            ["Deduce", "Use definitions, algebra and known facts, exactly as in a direct proof."],
            ["Conclude ¬p", "Then ¬q → ¬p holds, so the original p → q holds."],
          ].map(([a, b], i) => (
            <li key={a} className="flex gap-3">
              <span className="font-mono text-lg text-[#B48CFF] w-6 shrink-0">{i + 1}</span>
              <p className="text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">{a}</strong> — {b}</p>
            </li>
          ))}
        </ol>
      </Panel>

      <CheatKey
        title="Cheat key: contraposition"
        tagline="Flip and negate: p → q becomes ¬q → ¬p"
        rows={[
          { label: "USE IT WHEN", value: "Claim is p → q and the conclusion is negative or awkward (“odd”, “not”, “irrational”); direct stalls." },
          { label: "START WITH", value: "“We prove the contrapositive. Assume ¬q.”" },
          { label: "THE CORE MOVE", value: "Negate carefully (De Morgan, ¬∀ ≡ ∃¬), then do an ordinary direct proof of ¬p." },
          { label: "FINISH WITH", value: "“…so ¬p holds. Hence p → q.”" },
          { label: "WATCH OUT", value: "Converse and inverse are NOT equivalent. Write ¬q and ¬p out in full first." },
          { label: "IF YOU GET STUCK", value: "Try contradiction: assume p and ¬q together." },
        ]}
      />

      <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
        <p className="text-xs font-mono text-[#B48CFF]">CONTRAPOSITION · EXAMPLE 1</p>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">Claim: if 3n + 2 is odd, then n is odd.</p>
        <div className="mt-3 grid md:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#3A1C22]/30 border border-[#F87171]/40 p-3">
            <p className="text-xs font-semibold text-[#F87171]">DIRECT ATTEMPT: STALLS</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Assume 3n + 2 is odd: 3n + 2 = 2k + 1, so 3n + 1 = 2k. The parity of n is buried inside 3n. Dead end.</p>
          </div>
          <div className="rounded-lg bg-[#173626]/30 border border-[#4ADE80]/40 p-3">
            <p className="text-xs font-semibold text-[#4ADE80]">CONTRAPOSITIVE: WORKS</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Prove: if n is even, then 3n + 2 is even. Assume n = 2k.</p>
            <p className="mt-1 font-mono text-sm text-[#F4B942]">3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k + 1)</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">So 3n + 2 is even. The contrapositive holds, so the original claim holds. ∎</p>
          </div>
        </div>
      </div>

      <ProofExample
        tag="CONTRAPOSITION · EXAMPLE 2"
        claim="If n² is even, then n is even."
        proof={[
          { text: "Contrapositive: if n is odd, then n² is odd. This was proven directly earlier." },
          { formula: "n = 2k+1\nn² = 2(2k² + 2k) + 1" },
          { text: "n² is odd. So the contrapositive is true. Therefore if n² is even, then n is even." },
        ]}
        strategy={["Direct start: n² = 2k. Square roots are not integer algebra, so we stall.", "Contrapositive: if n is odd, then n² is odd.", "That is exactly Direct Proof, Example 1."]}
      />

      <ProofExample
        tag="CONTRAPOSITION · EXAMPLE 3"
        claim="If x + y ≥ 100, then x ≥ 50 or y ≥ 50."
        proof={[
          { text: "Contrapositive: if x < 50 and y < 50, then x + y < 100." },
          { text: "Assume x < 50 and y < 50. Add the inequalities:", formula: "x + y < 50 + 50 = 100" },
          { text: "So ¬(x + y ≥ 100), which is ¬p. Therefore the original claim holds." },
        ]}
        strategy={["Negate the conclusion with De Morgan: ¬(A ∨ B) ≡ ¬A ∧ ¬B.", "So ¬q is: x < 50 and y < 50.", "Show that forces x + y < 100."]}
      />

      <Panel>
        <SectionTitle title="Contrapositive vs converse vs inverse">
          Original: “If n &gt; 4, then n² &gt; 16.” (true)
        </SectionTitle>
        <DataTable
          rows={[
            ["Form", "Statement", "Truth", "Evidence"],
            ["Original p → q", "If n > 4 then n² > 16", "TRUE", "n > 4 ⇒ n² > 16"],
            ["Contrapositive ¬q → ¬p", "If n² ≤ 16 then n ≤ 4", "TRUE", "−4 ≤ n ≤ 4, so n ≤ 4. Equivalent to original"],
            ["Converse q → p", "If n² > 16 then n > 4", "FALSE", "Counterexample n = −5"],
            ["Inverse ¬p → ¬q", "If n ≤ 4 then n² ≤ 16", "FALSE", "Counterexample n = −5"],
          ]}
        />
        <p className="mt-3 text-sm text-[#9C93B3]">
          Affirming the conclusion = treating the converse as valid. Invalid. Denying the hypothesis = treating the inverse as valid. Invalid.
        </p>
      </Panel>
    </div>
  );
}
