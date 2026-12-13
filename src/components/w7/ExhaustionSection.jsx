import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { CodeBlock } from "../shared/CodeBlock";
import { PageHeader, CheatKey } from "../shared/Proof";

export default function ExhaustionSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof by exhaustion">
        Check P(x) for every x in a finite domain, one by one.
      </PageHeader>

      <Panel>
        <SectionTitle title="The method" />
        <ul className="mt-3 space-y-1 text-sm text-[#C9BFE3] list-disc pl-5">
          <li>The domain is finite (or reduced to a finite list).</li>
          <li>Every element is checked: one missed case ruins the proof.</li>
        </ul>
        <p className="mt-2 text-sm text-[#9C93B3]">Cost grows quickly. 4 cases fine; 4 million needs a computer.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Example: (n+1)² > 2ⁿ for n ∈ {1, 2, 3, 4}" />
        <DataTable
          rows={[
            ["n", "(n+1)²", "2ⁿ", ">"],
            ["1", "4", "2", "✓"],
            ["2", "9", "4", "✓"],
            ["3", "16", "8", "✓"],
            ["4", "25", "16", "✓"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">All four cases true, so the statement holds on the whole domain. ∎</p>
      </Panel>

      <Panel>
        <SectionTitle title="Exhaustion at scale">
          Claim: the only positive perfect cubes less than 1000 are 1, 8, 27, 64, 125, 216, 343, 512, 729.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm text-[#C9BFE3]">
            <p>Reduce to finite: 10³ = 1000, so any cube &lt; 1000 has n ≤ 9. Check each n:</p>
            <p className="mt-2 font-mono text-[#F4B942]">1 8 27 64 125 216 343 512 729</p>
            <p className="mt-2">Every n from 1 to 9 gives a cube below 1000, and n ≥ 10 gives ≥ 1000. ∎</p>
          </div>
          <CodeBlock
            title="python: exhaustion"
            code={`# exhaustion in Python\ncubes = []\nfor n in range(1, 10):\n    c = n ** 3\n    if c < 1000:\n        cubes.append(c)\nprint(cubes)\n# [1, 8, 27, 64, 125, 216, 343, 512, 729]`}
          />
        </div>
        <p className="mt-3 text-xs text-[#9C93B3]">
          Fun fact: the 1976 proof of the Four Color Theorem used a computer to check nearly two thousand configurations: exhaustion at scale.
        </p>
      </Panel>

      <CheatKey
        title="Cheat key: exhaustion"
        tagline="List all, check all"
        rows={[
          { label: "USE IT WHEN", value: "The domain is finite and small: n ∈ {1, 2, 3, 4}, or bounded (n < 1000)." },
          { label: "START WITH", value: "“We check every value of n in turn.”" },
          { label: "THE CORE MOVE", value: "Tabulate every element and test P(x) for each. Show your work." },
          { label: "FINISH WITH", value: "“All cases hold, so ∀x P(x).”" },
          { label: "WATCH OUT", value: "One missed case ruins it. A loop up to 10⁶ is not a proof for all n." },
          { label: "IF YOU GET STUCK", value: "Domain too large or infinite? Use cases or induction." },
        ]}
      />
    </div>
  );
}
