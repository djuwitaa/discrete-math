import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

const FUNDAMENTALS = [
  ["DEFINITION", "A relation R from A to B is any subset of A × B. We write (a,b) ∈ R or a R b. Unlike a function, one element of A may be related to zero, one, or many elements of B."],
  ["WHY IT MATTERS", "Real data is about connections: a student enrolled in a course, a task that must wait for another, a file that depends on a library. Relations are the mathematical shape of those connections."],
  ["THE GOAL", "Read a relation as a set of pairs, test reflexivity, symmetry, antisymmetry and transitivity, draw its matrix and digraph, then build equivalence classes and Hasse diagrams."],
  ["WHERE IT IS USED", "Relational databases and SQL joins, scheduling and dependency graphs, access-control rules, version control, compilers, and social-network friendship models."],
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
        <SectionTitle title="Start here: what a relation is">
          A relation drops the "exactly one output" rule and keeps every allowed pair.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {FUNDAMENTALS.map(([t, d]) => (
            <div key={t} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-xs font-mono font-semibold text-[#F4B942]">{t}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{d}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What you will learn in this topic" />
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
