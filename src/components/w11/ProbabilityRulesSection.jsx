import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

function Venn2() {
  return (
    <svg viewBox="0 0 220 130" className="w-full max-w-xs h-auto">
      <circle cx="85" cy="60" r="52" fill="#7C3AED" opacity="0.3" />
      <circle cx="125" cy="60" r="52" fill="#4ADE80" opacity="0.3" />
      <text x="52" y="38" fill="#B48CFF" fontSize="12">A: even</text>
      <text x="138" y="98" fill="#4ADE80" fontSize="12">B: &gt; 4</text>
      <text x="40" y="80" fill="#E4D9FF" fontSize="13">2, 4</text>
      <text x="160" y="42" fill="#E4D9FF" fontSize="13">5</text>
      <text x="103" y="62" fill="#0A0714" fontSize="13" fontWeight="bold">6</text>
      <text x="180" y="112" fill="#9C93B3" fontSize="11">1, 3 outside</text>
    </svg>
  );
}

export default function ProbabilityRulesSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING" title="Probability rules">
        Complement, union and conditional probability.
      </PageHeader>

      <Panel>
        <SectionTitle title="Complement rule: count what you do not want">
          <span className="font-mono text-[#F4B942]">P(Aᶜ) = 1 − P(A)</span>
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Three coin flips: 8 equally likely outcomes (2 × 2 × 2). "No heads" is just TTT, so P(no heads) = 1/8.</p>
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
          {["HHH", "HHT", "HTH", "HTT", "THH", "THT", "TTH", "TTT"].map((o) => (
            <span key={o} className={`px-2 py-1 rounded-lg border ${o === "TTT" ? "bg-[#3A1C22] border-[#F87171] text-[#F87171]" : "bg-[#173626] border-[#4ADE80] text-[#4ADE80]"}`}>{o}</span>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">P(at least one head) = 1 − 1/8 = 7/8. Use it when you see "at least one": count the opposite, then subtract from 1.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Union rule: do not count the overlap twice">
          <span className="font-mono text-[#F4B942]">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</span>
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <Venn2 />
          <div className="text-sm text-[#C9BFE3] space-y-2">
            <p>A = even = {"{2, 4, 6}"}: P(A) = 3/6.</p>
            <p>B = greater than 4 = {"{5, 6}"}: P(B) = 2/6.</p>
            <p>Overlap A ∩ B = {"{6}"}: P(A ∩ B) = 1/6.</p>
            <p className="font-mono text-[#F4B942]">P(A ∪ B) = 3/6 + 2/6 − 1/6 = 4/6 = 2/3</p>
            <p>6 appears in both sets, so it must be subtracted once. This is inclusion-exclusion for two sets.</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Conditional probability: shrink the space">
          <span className="font-mono text-[#F4B942]">P(A | B) = P(A ∩ B) / P(B)</span>
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">A card is drawn and you are told it is a face card. What is P(king | face card)?</p>
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">No information</p><p className="mt-1 text-[#C9BFE3]">P(king) = 4/52. Space = the whole deck (52).</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">New information</p><p className="mt-1 text-[#C9BFE3]">"The card is a face card." Space shrinks to 12 cards.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Updated answer</p><p className="mt-1 text-[#C9BFE3]">P(king | face card) = 4/12 = 1/3.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Knowing B changes the denominator. P(A | B) is read "probability of A given B".</p>
      </Panel>

      <Panel>
        <SectionTitle title="Which rule? Read the keyword" />
        <DataTable
          rows={[
            ["If you see...", "Use", "Formula"],
            ["\"not\", \"at least one\"", "Complement", "P(not E) = 1 − P(E)"],
            ["\"A or B\"", "Union", "P(A) + P(B) − P(A ∩ B)"],
            ["\"A and B\", independent", "Multiply", "P(A) · P(B)"],
            ["\"given that\"", "Conditional", "P(A ∩ B) / P(B)"],
            ["\"after the test says...\"", "Bayes", "P(B | A) P(A) / P(B)"],
          ]}
        />
      </Panel>

      <CheatKey
        title="Cheat key: discrete probability"
        tagline=""
        rows={[
          { label: "CLASSICAL", value: "P(E) = |E| / |S|. Count wanted, count all, divide." },
          { label: "COMPLEMENT", value: "P(not E) = 1 − P(E). Count what you do not want." },
          { label: "UNION", value: "P(A) + P(B) − P(A ∩ B). Do not count the overlap twice." },
          { label: "CONDITIONAL", value: "P(A | B) = P(A ∩ B) / P(B). Shrink the space to B." },
          { label: "INDEPENDENCE", value: "P(A ∩ B) = P(A) · P(B). Knowing B changes nothing." },
          { label: "BAYES", value: "P(A | B) = P(B | A) P(A) / P(B). Flip the conditional." },
        ]}
      />
    </div>
  );
}
