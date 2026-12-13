import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

const PASCAL = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1], [1, 6, 15, 20, 15, 6, 1]];

function Pascal() {
  return (
    <div className="flex flex-col items-center gap-1 font-mono">
      {PASCAL.map((row, i) => (
        <div key={i} className="flex gap-2">
          {row.map((v, j) => (
            <span key={j} className={`w-8 h-8 flex items-center justify-center rounded ${v === 15 ? "bg-[#F4B942] text-[#0A0714] font-bold" : "bg-[#130E20] text-[#E4D9FF]"}`}>{v}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function PermCombSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="Permutations and combinations">
        Order matters, or it does not.
      </PageHeader>

      <Panel>
        <SectionTitle title="Permutations: order matters">
          A permutation is an arrangement where the ORDER matters.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#7C3AED]/40 p-4 text-center">
          <p className="font-mono text-2xl sm:text-3xl text-[#F4B942]">P(n, r) = n! / (n − r)!</p>
          <p className="mt-2 text-sm text-[#C9BFE3]"><span className="font-mono text-[#B48CFF]">P</span> = permutation · <span className="font-mono text-[#B48CFF]">n</span> = total items · <span className="font-mono text-[#B48CFF]">r</span> = how many you pick · <span className="font-mono text-[#B48CFF]">n!</span> = n × (n−1) × … × 1</p>
        </div>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>5 runners for gold, silver, bronze: 5 × 4 × 3 = 60</p>
          <p>P(8, 3) = 8 × 7 × 6 = 336 podiums</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">The product rule with shrinking choices: any of 8 first, 7 next, 6 last. Order matters: C-F-A and F-C-A are different podiums.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Factorial: n! = n × (n−1) × … × 1. So 5! = 120, 4! = 24, 0! = 1. P(n, n) = n!.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Without repetition vs with repetition">
          A 4-digit PIN.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 font-mono text-base">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">No repeated digits</p><p className="mt-1 text-[#F4B942]">10 × 9 × 8 × 7 = 5,040 = P(10, 4)</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">Repeats allowed</p><p className="mt-1 text-[#F4B942]">10 × 10 × 10 × 10 = 10⁴ = 10,000 = nʳ</p></div>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">With repetition, each position always has all 10 choices. Without, choices shrink as digits are used.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Combinations: order does not matter">
          A combination is a selection where ORDER does NOT matter.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-4 text-center">
          <p className="font-mono text-2xl sm:text-3xl text-[#F4B942]">C(n, r) = n! / (r! (n − r)!)</p>
          <p className="mt-2 text-sm text-[#C9BFE3]"><span className="font-mono text-[#B48CFF]">C</span> = combination · <span className="font-mono text-[#B48CFF]">n</span> = total items · <span className="font-mono text-[#B48CFF]">r</span> = how many you pick · <span className="font-mono text-[#B48CFF]">r!</span> = removes the r! orderings we do not care about</p>
        </div>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>Choose a committee of 3 from 5 people: C(5, 3) = 5! / (3! · 2!) = 10</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Every committee is counted 3! = 6 times as an ordered pick, so we divide by r!: combination = permutation ÷ r!.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Symmetry: C(5, 3) = C(5, 2) = 10. Choosing who joins is the same as choosing who stays out, so C(n, r) = C(n, n − r). Shortcuts: C(n, 0) = C(n, n) = 1, C(n, 1) = n.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Permutation or combination?">
          Does swapping two chosen items give a different outcome?
        </SectionTitle>
        <DataTable
          rows={[
            ["YES → PERMUTATION", "NO → COMBINATION"],
            ["P(n, r) = n! / (n − r)!", "C(n, r) = n! / (r! (n − r)!)"],
            ["podium, PIN, seating, race results", "committee, lottery, poker hand"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Pascal's triangle: rows 0 to 6">
          Each cell is the sum of the two above it: C(n, r) = C(n−1, r−1) + C(n−1, r). Every row reads the same both ways, and row n sums to 2ⁿ.
        </SectionTitle>
        <div className="mt-4"><Pascal /></div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Connects to sets: a set with n elements has 2ⁿ subsets, and row n of the triangle counts them by size. C(6, 2) = 15 = C(5, 1) + C(5, 2) = 5 + 10.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Try this yourself" />
        <div className="mt-4 space-y-4">
          <div><p className="text-sm text-white">1. How many 8-bit strings have exactly three 1s?</p><p className="mt-1 text-sm text-[#C9BFE3]">C(8, 3) = 56.</p></div>
          <div><p className="text-sm text-white">2. Five runners: how many ways to award gold, silver, bronze?</p><p className="mt-1 text-sm text-[#C9BFE3]">P(5, 3) = 60.</p></div>
          <div><p className="text-sm text-white">3. How many students guarantee four share a birth month?</p><p className="mt-1 text-sm text-[#C9BFE3]">12·3 + 1 = 37.</p></div>
          <div><p className="text-sm text-white">4. A committee of 3 men and 2 women from 6 men and 5 women?</p><p className="mt-1 text-sm text-[#C9BFE3]">C(6, 3) · C(5, 2) = 20 · 10 = 200.</p></div>
          <div><p className="text-sm text-white">5. 4-letter lowercase passwords with no repeated letter?</p><p className="mt-1 text-sm text-[#C9BFE3]">P(26, 4) = 26·25·24·23 = 358,800.</p></div>
        </div>
      </Panel>
    </div>
  );
}

