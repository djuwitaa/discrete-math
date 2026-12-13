import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey, ProofExample } from "../shared/Proof";

export default function ExistenceSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof by existence">
        Goal: prove ∃x P(x). Show at least one object has the property.
      </PageHeader>

      <Panel>
        <SectionTitle title="Constructive, non-constructive, uniqueness" />
        <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3">
            <p className="font-semibold text-[#4ADE80]">Constructive · find a witness</p>
            <p className="mt-1 text-[#C9BFE3]">Exhibit a specific a and verify P(a). You do not need to explain how you found it. A witness is enough.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F4B942]/40 p-3">
            <p className="font-semibold text-[#F4B942]">Non-constructive · force it to exist</p>
            <p className="mt-1 text-[#C9BFE3]">Show an object must exist without producing it. Tools: contradiction, pigeonhole, case splits.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#B48CFF]/40 p-3">
            <p className="font-semibold text-[#B48CFF]">Uniqueness · exactly one: ∃!x</p>
            <p className="mt-1 text-[#C9BFE3]">Two parts: existence (some x has P(x)) and uniqueness (if P(y) and P(z), then y = z).</p>
          </div>
        </div>
      </Panel>

      <CheatKey
        title="Cheat key: existence"
        tagline="Find it, or force it. One witness settles ∃."
        rows={[
          { label: "USE IT WHEN", value: "The claim says “there exists”, “some”, “find”, “show that … can be …”." },
          { label: "START WITH", value: "Constructive: “Take x = a.” Non-constructive: “Suppose no such x exists…”." },
          { label: "THE CORE MOVE", value: "Verify P(a) completely. For ∃!: prove existence and uniqueness separately." },
          { label: "FINISH WITH", value: "“Hence ∃x P(x).”" },
          { label: "WATCH OUT", value: "A witness proves ∃ but never ∀. To refute a ∀ claim, one counterexample suffices." },
          { label: "IF YOU GET STUCK", value: "Use contradiction, pigeonhole, or cases." },
        ]}
      />

      <ProofExample
        tag="EXISTENCE · CONSTRUCTIVE EXAMPLE"
        claim="Some positive integer can be written as the sum of two cubes in two different ways."
        proof={[
          { text: "Witness: n = 1729." },
          { text: "Check:", formula: "1³ + 12³ = 1 + 1728 = 1729\n9³ + 10³ = 729 + 1000 = 1729" },
          { text: "Two different pairs give the same value. Therefore ∃n with the property." },
        ]}
        strategy={["Constructive: exhibit the number.", "Verify both decompositions by direct computation."]}
        extra={<p className="mt-3 text-xs text-[#9C93B3]">Fun fact: 1729 is the “taxicab number”, the smallest positive integer that is the sum of two positive cubes in two ways (Hardy and Ramanujan).</p>}
      />

      <ProofExample
        tag="EXISTENCE · NON-CONSTRUCTIVE EXAMPLE"
        claim="There exist irrational numbers x and y such that x^y is rational."
        proof={[
          { text: "Let t = √2^√2." },
          { text: "Case 1: t is rational. Take x = y = √2 (both irrational). Done." },
          { text: "Case 2: t is irrational. Take x = t and y = √2:", formula: "x^y = (√2^√2)^√2 = √2^(√2·√2) = √2² = 2" },
          { text: "2 is rational, and x, y are irrational. Done. Either way such a pair exists." },
        ]}
        strategy={["Consider √2^√2. We do not know yet if it is rational.", "Split into two cases (proof by cases).", "Either case produces a valid pair."]}
        extra={<p className="mt-3 text-xs text-[#9C93B3]">We never learned which case is true (it is Case 2, by Gelfond–Schneider).</p>}
      />

      <Panel>
        <SectionTitle title="Disproving ∀: the counterexample">
          <span className="font-mono text-[#F4B942]">¬∀x P(x) ≡ ∃x ¬P(x)</span>: one counterexample kills a universal claim.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-3 gap-3">
          {[
            ["“Every prime is odd.”", "Counterexample: n = 2 is prime and even."],
            ["“n² + n + 41 is prime for every n ≥ 0.”", "Counterexample: n = 40: 40² + 40 + 41 = 1681 = 41². Not prime."],
            ["“x² > x for every real x.”", "Counterexample: x = ½: x² = ¼ < ½."],
          ].map(([c, r]) => (
            <div key={c} className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3">
              <p className="text-sm font-semibold text-[#E4D9FF]">{c}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{r}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#9C93B3]">
          Warning: n² + n + 41 is prime for n = 0, 1, …, 39. Forty successes do not prove ∀. Checking examples is never a proof; one failure is a disproof.
        </p>
      </Panel>

      <ProofExample
        tag="EXISTENCE · UNIQUENESS EXAMPLE"
        claim="If a ≠ 0, the equation ax + b = 0 has exactly one real solution."
        proof={[
          { text: "Existence. Let r = −b/a (valid since a ≠ 0). Then ar + b = −b + b = 0." },
          { text: "Uniqueness. Suppose s is also a solution: as + b = 0." },
          { text: "Then ar + b = as + b, so ar = as. Since a ≠ 0, divide: r = s." },
          { text: "Therefore exactly one solution exists." },
        ]}
        strategy={["Part 1 (existence): produce a solution.", "Part 2 (uniqueness): take two solutions, show equal.", "Together: ∃!x."]}
      />
    </div>
  );
}
