import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

function MiniMatrix({ rows }) {
  return (
    <div className="inline-block font-mono text-sm">
      {rows.map((row, i) => (
        <div key={i} className="flex">
          {row.map((v, j) => <div key={j} className={`m-0.5 h-7 w-7 flex items-center justify-center rounded ${v ? "bg-[#7C3AED] text-white font-semibold" : "bg-[#130E20] text-[#5B5470]"}`}>{v}</div>)}
        </div>
      ))}
    </div>
  );
}

const PROPS = [
  { id: "reflexive", name: "Reflexive", def: "∀a ∈ A, (a, a) ∈ R", check: "Look for a loop on every node; the matrix diagonal is all 1. One missing loop breaks it.", yes: ["=", "≤", "divides"], no: ["<", "≠"], sat: [[1, 1, 0], [0, 1, 1], [0, 0, 1]], fail: [[1, 0, 0], [1, 1, 0], [0, 0, 0]] },
  { id: "symmetric", name: "Symmetric", def: "(a, b) ∈ R ⇒ (b, a) ∈ R", check: "Every arrow a → b needs a return b → a; the matrix equals its mirror image. Loops are always fine.", yes: ["=", "≠"], no: ["≤", "<", "divides"], sat: [[0, 1, 0], [1, 0, 1], [0, 1, 0]], fail: [[0, 1, 0], [0, 0, 1], [0, 0, 0]] },
  { id: "antisymmetric", name: "Antisymmetric", def: "(a, b) ∈ R and (b, a) ∈ R ⇒ a = b", check: "No two-way arrows between distinct nodes; no mirrored 1s off the diagonal. Loops are allowed.", yes: ["=", "≤", "<", "divides"], no: ["≠"], sat: [[0, 1, 0], [0, 0, 1], [0, 0, 0]], fail: [[0, 1, 0], [1, 0, 0], [0, 0, 0]] },
  { id: "transitive", name: "Transitive", def: "(a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R", check: "Every two-step path a → b → c has a one-step shortcut a → c. One missing shortcut breaks it.", yes: ["=", "≤", "<", "divides"], no: ["≠"], sat: [[0, 1, 1], [0, 0, 1], [0, 0, 0]], fail: [[0, 1, 0], [0, 0, 1], [0, 0, 0]] },
];

export default function PropertiesSection() {
  const [id, setId] = useState("reflexive");
  const p = PROPS.find((x) => x.id === id);
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 12 - RELATIONS AND ITS PROPERTIES" title="Properties of relations">
        Four questions we can ask about any relation on a set.
      </PageHeader>

      <Panel>
        <SectionTitle title="Pick a property">Click a property, then read its definition and picture test.</SectionTitle>
        <div className="mt-4 flex flex-wrap gap-2">
          {PROPS.map((pr) => (
            <button key={pr.id} onClick={() => setId(pr.id)} className={`px-4 py-2 rounded-full text-sm border transition ${id === pr.id ? "bg-[#7C3AED] border-transparent text-white" : "bg-[#130E20] border-[#2A2140] text-[#9C93B3] hover:text-[#E4D9FF]"}`}>{pr.name}</button>
          ))}
        </div>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
            <p className="text-sm font-semibold text-[#B48CFF]">{p.name}</p>
            <p className="mt-2 font-mono text-base text-[#F4B942]">{p.def}</p>
            <p className="mt-3 text-sm text-[#C9BFE3]"><span className="font-semibold text-[#E4D9FF]">How to check: </span>{p.check}</p>
            <div className="mt-3">
              <p className="text-xs text-[#9C93B3]">Yes: <span className="font-mono text-[#4ADE80]">{p.yes.join(", ")}</span></p>
              <p className="text-xs text-[#9C93B3]">No: <span className="font-mono text-[#F87171]">{p.no.join(", ")}</span></p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4 grid sm:grid-cols-2 gap-3">
            <div><p className="text-xs text-[#4ADE80] mb-1">✓ satisfies</p><MiniMatrix rows={p.sat} /></div>
            <div><p className="text-xs text-[#F87171] mb-1">✗ fails</p><MiniMatrix rows={p.fail} /></div>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Five relations, five properties">
          Decide each cell with a witness pair or a counterexample. One bad pair is enough for ✗.
        </SectionTitle>
        <DataTable
          rows={[
            ["Relation R on A", "Reflexive", "Irreflexive", "Symmetric", "Antisymmetric", "Transitive", "Preview"],
            ["a = b", "✓", "✗", "✓", "✓", "✓", "equivalence and partial order"],
            ["a ≤ b", "✓", "✗", "✗", "✓", "✓", "partial order"],
            ["a < b", "✗", "✓", "✗", "✓", "✓", "strict order"],
            ["a divides b", "✓", "✗", "✗", "✓", "✓", "partial order"],
            ["a ≠ b", "✗", "✓", "✓", "✗", "✗", "none of these"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Symmetric vs antisymmetric: a relation can be both (equality), or neither (a two-way pair plus a one-way arrow). Symmetric and antisymmetric are not opposites.
        </p>
      </Panel>

      <CheatKey
        title="Cheat key: properties of relations"
        tagline=""
        rows={[
          { label: "REFLEXIVE", value: "(a, a) ∈ R for every a. Picture: a loop on every node; diagonal all 1." },
          { label: "IRREFLEXIVE", value: "(a, a) ∉ R for every a. No loops at all." },
          { label: "SYMMETRIC", value: "(a, b) ∈ R ⇒ (b, a) ∈ R. Arrows in pairs; matrix = its mirror." },
          { label: "ANTISYMMETRIC", value: "(a,b), (b,a) ∈ R ⇒ a = b. No two-way arrow between distinct nodes." },
          { label: "TRANSITIVE", value: "(a,b), (b,c) ∈ R ⇒ (a,c) ∈ R. Every 2-step path has a shortcut." },
          { label: "PREVIEW", value: "Equivalence = reflexive + symmetric + transitive. Partial order = reflexive + antisymmetric + transitive." },
        ]}
      />
    </div>
  );
}

