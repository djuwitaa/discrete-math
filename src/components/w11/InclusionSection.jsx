import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function Venn3() {
  return (
    <svg viewBox="0 0 300 215" className="w-full max-w-md h-auto">
      <circle cx="115" cy="95" r="70" fill="#7C3AED" opacity="0.3" />
      <circle cx="185" cy="95" r="70" fill="#4ADE80" opacity="0.3" />
      <circle cx="150" cy="160" r="70" fill="#F4B942" opacity="0.3" />
      <text x="78" y="78" fill="#E4D9FF" fontSize="14">27</text>
      <text x="220" y="78" fill="#E4D9FF" fontSize="14">14</text>
      <text x="146" y="196" fill="#E4D9FF" fontSize="14">7</text>
      <text x="146" y="78" fill="#E4D9FF" fontSize="14">13</text>
      <text x="116" y="140" fill="#E4D9FF" fontSize="14">7</text>
      <text x="182" y="140" fill="#E4D9FF" fontSize="14">3</text>
      <text x="147" y="112" fill="#0A0714" fontSize="14" fontWeight="bold">3</text>
      <text x="50" y="38" fill="#B48CFF" fontSize="12">A: ÷2</text>
      <text x="202" y="38" fill="#4ADE80" fontSize="12">B: ÷3</text>
      <text x="120" y="212" fill="#F4B942" fontSize="12">C: ÷5</text>
    </svg>
  );
}

export default function InclusionSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING" title="Inclusion-exclusion">
        Do not count anyone twice.
      </PageHeader>

      <Panel>
        <SectionTitle title="Two sets: do not count the overlap twice">
          <span className="font-mono text-[#F4B942]">|A ∪ B| = |A| + |B| − |A ∩ B|</span>
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">30 students: 18 take Python, 15 take Java, 7 take both.</p>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">|A ∪ B| = 18 + 15 − 7 = 26</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Why subtract 7? The 7 who take both were counted once in the Python 18 and again in the Java 15. Take at least one: 26. Take neither: 30 − 26 = 4.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Multiples of 3 or 5 in 1–30">
          Question: how many integers from 1 to 30 are divisible by 3 or by 5?
        </SectionTitle>
        <ol className="mt-3 space-y-1 text-sm text-[#C9BFE3] list-decimal pl-5">
          <li>Count A (multiples of 3): |A| = 10.</li>
          <li>Count B (multiples of 5): |B| = 6.</li>
          <li>Add: 10 + 6 = 16, but 15 and 30 are counted twice.</li>
          <li>Subtract the overlap (multiples of 15): |A ∩ B| = 2.</li>
        </ol>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">|A ∪ B| = 10 + 6 − 2 = 14</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Scale up to 1–100: ⌊100/3⌋ = 33, ⌊100/5⌋ = 20, ⌊100/15⌋ = 6, so 33 + 20 − 6 = 47.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Three sets: multiples of 2, 3 or 5 in 1–100" />
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <Venn3 />
          <div className="text-sm text-[#C9BFE3] space-y-2">
            <p>1. Add the three sets: 50 + 33 + 20 = 103. Too much, some numbers counted twice or three times.</p>
            <p>2. Subtract the pairs: (16 + 10 + 6) = 32. 103 − 32 = 71. Now the triple overlap is removed too many times.</p>
            <p>3. Add the triple back: ⌊100/30⌋ = 3. 71 + 3 = 74.</p>
            <p className="font-mono text-[#F4B942]">|A ∪ B ∪ C| = 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74</p>
            <p>So 100 − 74 = 26 are divisible by none of them. Check: 27 + 14 + 7 + 13 + 7 + 3 + 3 = 74.</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="The pattern: alternate the signs">
          <span className="font-mono text-[#F4B942]">|A₁ ∪ … ∪ Aₙ| = Σ|Aᵢ| − Σ|Aᵢ ∩ Aⱼ| + Σ|Aᵢ ∩ Aⱼ ∩ Aₖ| − …</span>
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Add every set, subtract every overlap of 2, add back overlaps of 3, and so on. "None of them" = total − union.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Worked example: divisible by 4 or 6">
          How many integers from 1 to 60 are divisible by 4 or by 6?
        </SectionTitle>
        <ol className="mt-3 space-y-1 text-sm text-[#C9BFE3] list-decimal pl-5">
          <li>Name the sets: A = multiples of 4, B = multiples of 6.</li>
          <li>Count each: ⌊60/4⌋ = 15 and ⌊60/6⌋ = 10.</li>
          <li>Overlap: divisible by both means lcm(4, 6) = 12: ⌊60/12⌋ = 5. (Not 24!)</li>
          <li>Combine: 15 + 10 − 5 = 20.</li>
        </ol>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">Answer: 20</p>
      </Panel>

      <Panel>
        <SectionTitle title="Which tool? A decision guide" />
        <DataTable
          rows={[
            ["Situation", "Tool", "Formula"],
            ["Must something happen? \"at least\" in one group", "Pigeonhole", "⌈N / k⌉"],
            ["Groups overlap, asking \"A or B\"", "Inclusion-exclusion", "|A| + |B| − |A ∩ B|"],
            ["Answer builds from smaller cases", "Recurrence", "aₙ = aₙ₋₁ + aₙ₋₂"],
            ["Choosing or arranging r of n items", "P, C, n^r, stars & bars", "P(n,r) · n^r · C(n,r) · C(n+r−1, r)"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Common counting mistakes" />
        <ul className="mt-3 space-y-2 text-sm text-[#C9BFE3] list-disc pl-5">
          <li><strong className="text-[#E4D9FF]">Permutation when order is irrelevant:</strong> if swapping gives the same result, divide by r! (use C, not P).</li>
          <li><strong className="text-[#E4D9FF]">Forgetting the overlap:</strong> for "A or B", subtract |A ∩ B|. The overlap of 4 and 6 is 12, not 24.</li>
          <li><strong className="text-[#E4D9FF]">Pigeonhole off-by-one:</strong> to guarantee 3 in one month you need 25 people, not 24.</li>
          <li><strong className="text-[#E4D9FF]">Adding when stages multiply:</strong> stages in a row (AND) multiply; separate cases (OR) add.</li>
        </ul>
        <p className="mt-2 text-sm text-[#9C93B3]">When unsure, test your formula on a tiny version you can list by hand.</p>
      </Panel>
    </div>
  );
}

