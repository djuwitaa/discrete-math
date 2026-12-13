import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey, ProofExample } from "../shared/Proof";

export default function ContradictionSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof by contradiction">
        To prove p: assume ¬p is true and derive a logical impossibility.
      </PageHeader>

      <Panel>
        <SectionTitle title="Assume the opposite, then break the math" />
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942]">
          ¬p → (r ∧ ¬r)
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">
          r ∧ ¬r is always false, so the only way ¬p → F can be true is if ¬p is false. Indirect method: it never builds p directly; it shows the opposite is impossible.
        </p>
        <ol className="mt-4 space-y-3">
          {[
            ["Assume the opposite", "Suppose ¬p. For p → q, suppose p ∧ ¬q."],
            ["Derive a contradiction", "Reach some r and ¬r: a clash with a known fact, a given, or itself."],
            ["Conclude", "The assumption must be false, so p is true."],
          ].map(([a, b], i) => (
            <li key={a} className="flex gap-3">
              <span className="font-mono text-lg text-[#B48CFF] w-6 shrink-0">{i + 1}</span>
              <p className="text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">{a}</strong> — {b}</p>
            </li>
          ))}
        </ol>
      </Panel>

      <CheatKey
        title="Cheat key: contradiction"
        tagline="Assume the opposite, then break the math"
        rows={[
          { label: "USE IT WHEN", value: "The claim says “irrational”, “infinitely many”, “no such … exists”, “at most”." },
          { label: "START WITH", value: "“Suppose, for contradiction, that ¬p.” (For p → q: suppose p and ¬q.)" },
          { label: "THE CORE MOVE", value: "Derive r and ¬r: a clash with a known fact, a given, or the assumption itself." },
          { label: "FINISH WITH", value: "“This is a contradiction, so the assumption is false and p holds.”" },
          { label: "WATCH OUT", value: "Name the contradiction explicitly. Do not just write “absurd”." },
          { label: "IF YOU GET STUCK", value: "Re-check how you negated p. If conditional, try contraposition." },
        ]}
      />

      <ProofExample
        tag="CONTRADICTION · EXAMPLE 1"
        claim="√2 is irrational."
        proof={[
          { text: "Suppose √2 is rational: √2 = a/b, integers, b ≠ 0, gcd(a, b) = 1." },
          { text: "Square:", formula: "2b² = a²" },
          { text: "So a² is even, hence a is even (contraposition example). Write a = 2c." },
          { text: "Then 2b² = 4c², so b² = 2c²: b² is even, hence b is even." },
          { text: "Both a and b are even, so 2 divides gcd(a, b). This contradicts gcd(a, b) = 1. So √2 is irrational." },
        ]}
        strategy={["Assume the opposite: √2 = a/b in lowest terms.", "Show a and b are both even.", "That contradicts “lowest terms”."]}
      />

      <ProofExample
        tag="CONTRADICTION · EXAMPLE 2"
        claim="There are infinitely many primes."
        proof={[
          { text: "Suppose the only primes are p₁, p₂, …, pₙ." },
          { text: "Let Q = p₁p₂…pₙ + 1." },
          { text: "Q > 1, so Q has a prime factor p. That p is one of the pᵢ." },
          { text: "Then p divides p₁…pₙ and p divides Q, so p divides Q − p₁…pₙ = 1." },
          { text: "But no prime divides 1. Contradiction. So the list was not complete: infinitely many primes." },
        ]}
        strategy={["Suppose there are only finitely many.", "Build a number that no listed prime divides.", "Every integer > 1 has a prime factor: clash."]}
      />

      <ProofExample
        tag="CONTRADICTION · EXAMPLE 3"
        claim="Pigeonhole principle: among any 22 days, at least 4 fall on the same weekday."
        proof={[
          { text: "Suppose no weekday has 4 or more of the 22 days." },
          { text: "Then each of the 7 weekdays has at most 3 of them.", formula: "Total days ≤ 7 × 3 = 21" },
          { text: "But we have 22 days. 22 ≤ 21 is a contradiction." },
          { text: "Therefore some weekday has at least 4 of the days." },
        ]}
        strategy={["Suppose the claim fails.", "Then every weekday has at most 3 of the days.", "Count the total and compare to 22."]}
      />

      <Panel>
        <SectionTitle title="Contradiction vs contraposition" />
        <DataTable
          rows={[
            ["", "Contraposition", "Contradiction"],
            ["Applies to", "Only conditionals p → q", "Any statement p"],
            ["You assume", "¬q", "¬p (for p → q: p ∧ ¬q)"],
            ["You aim for", "A known target: ¬p", "Any contradiction r ∧ ¬r, found along the way"],
            ["Ends with", "“So ¬p. Hence p → q.”", "“Contradiction. So the assumption is false.”"],
            ["Best when", "Conclusion is negative; negation gives workable algebra", "Claim says “irrational”, “infinitely many”, “no … exists”"],
          ]}
        />
        <p className="mt-3 text-sm text-[#9C93B3]">
          Rule of thumb: every contraposition proof can be rewritten as a contradiction (assume p ∧ ¬q, derive ¬p, clash with p), but not the other way
          round. If a clean contrapositive exists, prefer it: it is shorter.
        </p>
      </Panel>
    </div>
  );
}
