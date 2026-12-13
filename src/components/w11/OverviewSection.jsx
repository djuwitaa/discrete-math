import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

const LEARN = [
  ["1 · Discrete Probability", "How likely is an event?", ["Sample space and events", "Probability as a ratio", "Conditional probability, independence", "Bayes' theorem and why it matters", "How this connects to AI"]],
  ["2 · Advanced Counting", "How do we count the hard cases?", ["Sum rule and product rule", "Permutations and combinations", "Pigeonhole principle", "Repetition, stars and bars", "Recurrences, inclusion-exclusion"]],
];

const WHY = [
  ["#", "Uncertainty is everywhere", "Is this email spam? Is this part defective? Will this user click? Probability turns \"maybe\" into a number a program can use."],
  ["?", "Too many possibilities", "How many passwords, test cases or schedules exist? Counting tells us without listing every one."],
  ["AI", "AI is built on both", "Models output probabilities, and measure performance by counting cases. Both ideas start here."],
];

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING" title="Discrete probability and advanced counting">
        How likely is an event? How do we count the hard cases?
      </PageHeader>

      <Panel>
        <SectionTitle title="What you will learn today" />
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {LEARN.map(([title, sub, items]) => (
            <div key={title} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{sub}</p>
              <ul className="mt-3 space-y-1">
                {items.map((i) => <li key={i} className="text-sm text-[#9C93B3]">• {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Why does a programmer need this?" />
        <div className="mt-4 grid sm:grid-cols-3 gap-3">
          {WHY.map(([icon, title, body]) => (
            <div key={title} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="font-mono text-xl text-[#B48CFF]">{icon}</p>
              <p className="mt-1 text-sm font-semibold text-[#E4D9FF]">{title}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{body}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="How today's topics connect" />
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#0F0A1A] border border-[#7C3AED]/40 p-4">
            <p className="text-xs font-semibold text-[#B48CFF]">PART 1 · PROBABILITY</p>
            <p className="mt-2 font-mono text-sm text-[#F4B942]">Sample space → Event → P(E) = |E| / |S| → Conditional → Bayes' theorem</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">Counting gives |E| and |S|.</p>
          </div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#4ADE80]/40 p-4">
            <p className="text-xs font-semibold text-[#4ADE80]">PART 2 · COUNTING</p>
            <p className="mt-2 font-mono text-sm text-[#F4B942]">Sum & product → Perm & comb → Pigeonhole → Repetition, stars & bars → Recurrence & overlaps</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">Probability is counting with a denominator.</p>
          </div>
        </div>
      </Panel>
    </div>
  );
}
