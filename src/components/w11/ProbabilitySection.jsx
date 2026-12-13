import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function DiceGrid({ highlight = 7 }) {
  const rows = [];
  for (let d1 = 1; d1 <= 6; d1++) {
    const cells = [];
    for (let d2 = 1; d2 <= 6; d2++) cells.push(d1 + d2);
    rows.push(cells);
  }
  return (
    <div className="overflow-x-auto">
      <div className="inline-block">
        <div className="grid" style={{ gridTemplateColumns: "2rem repeat(6, 2.5rem)" }}>
          <div />
          {[1, 2, 3, 4, 5, 6].map((d) => <div key={d} className="text-center font-mono text-xs text-[#9C93B3]">{d}</div>)}
        </div>
        {rows.map((cells, i) => (
          <div key={i} className="grid" style={{ gridTemplateColumns: "2rem repeat(6, 2.5rem)" }}>
            <div className="font-mono text-xs text-[#9C93B3] self-center">{i + 1}</div>
            {cells.map((sum, j) => (
              <div key={j} className={`m-0.5 h-9 flex items-center justify-center rounded font-mono text-sm ${sum === highlight ? "bg-[#F4B942] text-[#0A0714] font-bold" : "bg-[#130E20] text-[#E4D9FF]"}`}>{sum}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProbabilitySection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING" title="Probability basics">
        How likely is an event?
      </PageHeader>

      <Panel>
        <SectionTitle title="What is probability?">
          A number between 0 and 1 that says how likely an event is to happen.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Discrete</p><p className="mt-1 text-[#C9BFE3]">Outcomes you can list or count: die faces, coin sides, bit strings, number of defective items.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Continuous</p><p className="mt-1 text-[#C9BFE3]">Any value in a range: exact temperature, exact time. We skip these here.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Easier way to think about it: repeat the experiment 1,000 times. Probability is the fraction of times the event shows up. P = 0.7 means about 700 out of 1,000.</p>
      </Panel>

      <Panel>
        <SectionTitle title="The probability scale: 0 to 1" />
        <div className="mt-4">
          <div className="h-3 rounded-full bg-[#1A1330] overflow-hidden flex">
            <div className="h-full w-1/2 bg-gradient-to-r from-[#F87171] to-[#F4B942]" />
            <div className="h-full w-1/2 bg-gradient-to-r from-[#F4B942] to-[#4ADE80]" />
          </div>
          <div className="mt-2 flex justify-between font-mono text-xs text-[#9C93B3]">
            <span>0 · impossible</span><span>1/2 · coin heads</span><span>1 · certain</span>
          </div>
        </div>
        <div className="mt-3 grid sm:grid-cols-3 gap-2 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-2 text-center"><p className="font-mono text-[#F4B942]">1/6</p><p className="text-[#9C93B3]">roll a 3 on one die</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-2 text-center"><p className="font-mono text-[#F4B942]">5/6</p><p className="text-[#9C93B3]">do NOT roll a 3</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-2 text-center"><p className="font-mono text-[#F4B942]">50%</p><p className="text-[#9C93B3]">1/2 = 0.5</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Four words you must know" />
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          {[
            ["Experiment", "A process with an uncertain result. Example: roll one die."],
            ["Outcome", "One single result of the experiment. Example: the die shows 4."],
            ["Sample space S", "The set of ALL possible outcomes. Example: S = {1, 2, 3, 4, 5, 6}."],
            ["Event E", "Any subset of S that we care about. Example: E = \"even\" = {2, 4, 6}."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">{t}</p><p className="mt-1 text-[#C9BFE3]">{d}</p></div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Rolling a die">
          <span className="font-mono text-[#F4B942]">S = {"{1, 2, 3, 4, 5, 6}"}</span>. Event E = "the roll is even" = {"{2, 4, 6}"}.
        </SectionTitle>
        <p className="mt-3 font-mono text-sm text-[#F4B942]">P(E) = |E| / |S| = 3 / 6 = 1/2</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n} className={`w-10 h-10 flex items-center justify-center rounded-lg font-mono border ${n % 2 === 0 ? "bg-[#173626] border-[#4ADE80] text-[#4ADE80]" : "bg-[#130E20] border-[#2A2140] text-[#9C93B3]"}`}>{n}</span>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Rules: 0 ≤ P(E) ≤ 1, P(S) = 1, P(not E) = 1 − P(E). A or B = A ∪ B, A and B = A ∩ B, not A = Aᶜ.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Understanding OR and AND">
          A = even = {"{2, 4, 6}"}, B = greater than 3 = {"{4, 5, 6}"}.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">OR (union)</p><p className="mt-1 font-mono text-[#F4B942]">A ∪ B = {"{2, 4, 5, 6}"}</p><p className="mt-1 text-[#C9BFE3]">P(A ∪ B) = 4/6 = 2/3</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">AND (intersection)</p><p className="mt-1 font-mono text-[#F4B942]">A ∩ B = {"{4, 6}"}</p><p className="mt-1 text-[#C9BFE3]">P(A ∩ B) = 2/6 = 1/3</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Count, count, divide">
          10 lucky draw tickets, 3 winning. Pick one. What is the probability of winning?
        </SectionTitle>
        <div className="mt-3 flex flex-wrap gap-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className={`w-10 h-10 flex items-center justify-center rounded-lg font-mono text-sm ${i < 3 ? "bg-[#F4B942] text-[#0A0714] font-bold" : "bg-[#130E20] border border-[#2A2140] text-[#9C93B3]"}`}>{i < 3 ? "W" : i + 1}</span>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">1. Count |S| = 10 (all tickets). 2. Count |E| = 3 (winning). 3. Divide: P(E) = 3/10.</p>
        <p className="mt-2 text-xs text-[#9C93B3]">Only valid when every outcome is equally likely. "Tomorrow it rains or it does not" is NOT 50/50: the outcomes are not equally likely.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Two coin flips: build the sample space">
          |S| = 2 × 2 = 4. Event "exactly one head" = {"{HT, TH}"}.
        </SectionTitle>
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
          {["HH", "HT", "TH", "TT"].map((o) => (
            <span key={o} className={`px-3 py-1.5 rounded-lg border ${o === "HT" || o === "TH" ? "bg-[#173626] border-[#4ADE80] text-[#4ADE80]" : "bg-[#130E20] border-[#2A2140] text-[#9C93B3]"}`}>{o}</span>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">P(exactly one head) = 2/4 = 1/2. Two outcomes per flip, and we flip twice, so 2 × 2 = 4.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Two dice: the sample space">
          Ordered pairs (die 1, die 2), so |S| = 6 × 6 = 36. Each cell is the sum.
        </SectionTitle>
        <div className="mt-3"><DiceGrid /></div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Sum of 7: E = {"{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)}"}, |E| = 6, so P(sum = 7) = 6/36 = 1/6. The middle sums are most likely: 7 has 6 ways, but 2 and 12 have only 1 way each.
        </p>
      </Panel>
    </div>
  );
}

