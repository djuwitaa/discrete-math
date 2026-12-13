import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

const RECAP = [
  ["A set", "an unordered collection; union, intersection, difference, and complement combine sets."],
  ["The Cartesian product A×B", "collects every ordered pair (a,b) with a∈A and b∈B."],
  ["A function", "maps every element of its domain to exactly one element of its codomain."],
  ["Bijections", "let us compare the size (cardinality) of sets, even infinite ones."],
];

const ROADMAP = [
  ["1", "What relations are & their properties"],
  ["2", "Matrices & digraphs of relations"],
  ["3", "Equivalence relations & classes"],
  ["4", "Partial orders & Hasse diagrams"],
  ["5", "Closures of relations"],
];

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 12 - RELATIONS AND ITS PROPERTIES" title="Relations and its properties">
        Drop the one-output rule: any set of pairs is a relation.
      </PageHeader>

      <Panel>
        <SectionTitle title="Where we left off" />
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {RECAP.map(([t, d]) => (
            <div key={t} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-sm font-semibold text-[#B48CFF]">{t}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{d}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Today's roadmap" />
        <ol className="mt-4 space-y-2">
          {ROADMAP.map(([n, t]) => (
            <li key={n} className="flex gap-3">
              <span className="font-mono text-lg text-[#B48CFF] w-6 shrink-0">{n}</span>
              <p className="text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">{t}</strong></p>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel>
        <SectionTitle title="The chain: from sets to properties" />
        <div className="mt-4 grid sm:grid-cols-5 gap-2 text-center text-sm">
          {[["Sets", "unordered, distinct"], ["Functions", "one output per input"], ["Sequences & Sums", "functions on ℕ"], ["Relations", "any subset of A × B"], ["Properties", "reflexive, symmetric, …"]].map(([t, d]) => (
            <div key={t} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">{t}</p><p className="mt-1 text-xs text-[#C9BFE3]">{d}</p></div>
          ))}
        </div>
        <p className="mt-3 font-mono text-sm text-[#F4B942]">A × B → function (one per input) → relation (any) → properties</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">When to use this in proof: direct proof for ⊆, counterexamples for properties, induction for sums.</p>
      </Panel>
    </div>
  );
}
