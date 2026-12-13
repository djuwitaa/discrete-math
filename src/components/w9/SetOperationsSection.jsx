import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function VennDemo() {
  const [op, setOp] = useState("union");
  const ops = [
    ["union", "A ∪ B", "in A or B (or both)"],
    ["intersection", "A ∩ B", "in both A and B"],
    ["difference", "A − B", "in A but not B"],
    ["complement", "Aᶜ", "outside A (inside U)"],
  ];
  const current = ops.find((o) => o[0] === op);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {ops.map(([id, label]) => (
          <button key={id} onClick={() => setOp(id)} className={`px-3 py-1.5 rounded-full text-sm border transition ${op === id ? "bg-[#7C3AED] border-transparent text-white" : "bg-[#130E20] border-[#2A2140] text-[#9C93B3] hover:text-[#E4D9FF]"}`}>{label}</button>
        ))}
      </div>
      <svg viewBox="0 0 250 165" className="mt-3 w-full max-w-sm h-auto">
        <defs>
          <clipPath id="va2"><circle cx="105" cy="80" r="50" /></clipPath>
          <clipPath id="vb2"><circle cx="145" cy="80" r="50" /></clipPath>
          <mask id="mB"><rect width="250" height="165" fill="white" /><circle cx="145" cy="80" r="50" fill="black" /></mask>
        </defs>
        <rect x="10" y="10" width="230" height="145" rx="12" fill={op === "complement" ? "#7C3AED" : "#0F0A1A"} opacity={op === "complement" ? 0.3 : 1} stroke="#F4B942" strokeDasharray="5 3" />
        <text x="20" y="28" fill="#F4B942" fontSize="12">U = {"{1, 2, 3, 4, 5, 6}"}</text>
        {op === "union" && <><circle cx="105" cy="80" r="50" fill="#7C3AED" opacity="0.5" /><circle cx="145" cy="80" r="50" fill="#4ADE80" opacity="0.5" /></>}
        {op === "intersection" && <><circle cx="105" cy="80" r="50" fill="#7C3AED" opacity="0.25" /><circle cx="145" cy="80" r="50" fill="#4ADE80" opacity="0.25" /><circle cx="105" cy="80" r="50" fill="#F4B942" opacity="0.85" clipPath="url(#vb2)" /></>}
        {op === "difference" && <><circle cx="105" cy="80" r="50" fill="#7C3AED" opacity="0.5" mask="url(#mB)" /><circle cx="145" cy="80" r="50" fill="none" stroke="#4ADE80" strokeDasharray="4" /></>}
        {op === "complement" && <circle cx="105" cy="80" r="50" fill="#0A0714" />}
        {op !== "complement" && <circle cx="105" cy="80" r="50" fill="none" stroke="#7C3AED" strokeWidth="2" />}
        {op !== "complement" && <circle cx="145" cy="80" r="50" fill="none" stroke="#4ADE80" strokeWidth="2" />}
        {op === "complement" && <circle cx="105" cy="80" r="50" fill="#0A0714" stroke="#7C3AED" strokeWidth="2" />}
        <text x="72" y="56" fill="#E4D9FF" fontSize="14">A</text>
        {op !== "complement" && <text x="170" y="56" fill="#E4D9FF" fontSize="14">B</text>}
        <text x="72" y="80" fill="#E4D9FF" fontSize="12" fontFamily="Consolas, monospace">1</text>
        <text x="66" y="102" fill="#E4D9FF" fontSize="12" fontFamily="Consolas, monospace">2</text>
        <text x="122" y="84" fill="#0A0714" fontSize="13" fontWeight="bold" fontFamily="Consolas, monospace">3</text>
        {op !== "complement" && <><text x="152" y="80" fill="#E4D9FF" fontSize="12" fontFamily="Consolas, monospace">4</text><text x="158" y="102" fill="#E4D9FF" fontSize="12" fontFamily="Consolas, monospace">5</text></>}
        <text x="205" y="142" fill="#9C93B3" fontSize="12" fontFamily="Consolas, monospace">6</text>
        <text x="125" y="160" textAnchor="middle" fill="#9C93B3" fontSize="11">{current[2]}</text>
      </svg>
    </div>
  );
}

export default function SetOperationsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="Set operations">
        Build new sets from old ones with union, intersection, difference and complement.
      </PageHeader>

      <Panel>
        <SectionTitle title="Union">
          The union A ∪ B is the set of elements that are in A, in B, or in both.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">A ∪ B = {"{x ∣ x ∈ A ∨ x ∈ B}"}</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Examples: {"{1, 3, 5} ∪ {1, 2, 3} = {1, 2, 3, 5}"}. Union corresponds to OR (∨).</p>
      </Panel>

      <Panel>
        <SectionTitle title="Intersection and disjoint sets">
          The intersection A ∩ B is the set of elements in both A and B.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">A ∩ B = {"{x ∣ x ∈ A ∧ x ∈ B}"}</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Examples: {"{1, 3, 5} ∩ {1, 2, 3} = {1, 3}"}. Intersection corresponds to AND (∧).</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Disjoint: A ∩ B = ∅. Two sets are disjoint if they have no common elements.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Difference">
          The difference A − B is the set of elements in A that are not in B.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">A − B = {"{x ∣ x ∈ A ∧ x ∉ B}"} (sometimes A∖B)</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Examples: {"{1, 3, 5} − {1, 2, 3} = {5}"}. {"{1, 2, 3} − {1, 3, 5} = {2}"}: order matters, difference is not commutative.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Complement">
          The complement of A, written Aᶜ, is U − A: everything in U that is not in A.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">Aᶜ = {"{x ∈ U ∣ x ∉ A}"}</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Always name U. Then A − B = A ∩ Bᶜ. Example: U = ℤ⁺, A = {"{n ∣ n > 10}"}, so Aᶜ = {"{1, 2, ..., 10}"}.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Interactive Venn diagram">Click to shade each operation.</SectionTitle>
        <div className="mt-3"><VennDemo /></div>
      </Panel>

      <Panel>
        <SectionTitle title="The four basic operations" />
        <DataTable
          rows={[
            ["Operation", "Element x belongs when", "Logic twin"],
            ["Union A ∪ B", "x ∈ A or x ∈ B (or both)", "∨ OR"],
            ["Intersection A ∩ B", "x ∈ A and x ∈ B", "∧ AND"],
            ["Difference A − B", "x ∈ A and x ∉ B", "∧ with ¬"],
            ["Complement Aᶜ", "x ∈ U and x ∉ A", "¬ NOT"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Set identities">
          Twin of logic: ∪ ↔ ∨, ∩ ↔ ∧, complement ↔ ¬, U ↔ T, ∅ ↔ F. Both are special cases of Boolean algebra.
        </SectionTitle>
        <DataTable
          rows={[
            ["Identity", "Name"],
            ["A ∩ U = A", "Identity laws"],
            ["A ∪ ∅ = A", "Identity laws"],
            ["A ∪ U = U", "Domination laws"],
            ["A ∩ ∅ = ∅", "Domination laws"],
            ["A ∪ A = A", "Idempotent laws"],
            ["A ∩ A = A", "Idempotent laws"],
            ["(Aᶜ)ᶜ = A", "Complementation law"],
            ["A ∪ B = B ∪ A", "Commutative laws"],
            ["A ∩ B = B ∩ A", "Commutative laws"],
            ["A ∪ (B ∪ C) = (A ∪ B) ∪ C", "Associative laws"],
            ["A ∩ (B ∩ C) = (A ∩ B) ∩ C", "Associative laws"],
            ["A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)", "Distributive laws"],
            ["A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)", "Distributive laws"],
            ["(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ", "De Morgan's laws"],
            ["(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ", "De Morgan's laws"],
            ["A ∪ (A ∩ B) = A", "Absorption laws"],
            ["A ∩ (A ∪ B) = A", "Absorption laws"],
            ["A ∪ Aᶜ = U", "Complement laws"],
            ["A ∩ Aᶜ = ∅", "Complement laws"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Symmetric difference and De Morgan" />
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">Symmetric difference</p>
            <p className="mt-1 font-mono text-[#F4B942]">A ⊕ B = (A − B) ∪ (B − A)</p>
            <p className="mt-1 text-[#C9BFE3]">Exactly one: XOR for sets.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">De Morgan</p>
            <p className="mt-1 font-mono text-[#F4B942]">(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ</p>
            <p className="mt-1 text-[#C9BFE3]">Swap ∪ ↔ ∩.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: U = {"{1, …, 6}"}, A = {"{1,2,3}"}, B = {"{2,4,6}"}. Aᶜ = {"{4,5,6}"}, Bᶜ = {"{1,3,5}"}, so (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ = {"{5}"}.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Three ways to prove a set identity" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">1. Subset method</p><p className="mt-1 text-[#C9BFE3]">Show each side is a subset of the other. Take an arbitrary element from one side and use the definitions.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">2. Membership table</p><p className="mt-1 text-[#C9BFE3]">List every membership combination (1 = in, 0 = out). The columns for both sides must match. 2ⁿ rows for n sets.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">3. Apply identities</p><p className="mt-1 text-[#C9BFE3]">Transform one side step by step into the other, naming each law. Efficient when you recognize the laws.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Venn diagrams help you see an identity with two or three sets, but they are an informal argument. Formalise with one of the three methods above.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Practice" />
        <div className="mt-4 space-y-5">
          <div>
            <p className="text-sm text-white">Q1: U = {"{1, 2, 3, 4, 5, 6, 7, 8}"}, A = {"{1, 2, 3, 4}"}, B = {"{3, 4, 5, 6}"}. Find A ∪ B, A ∩ B, A − B, B − A and Aᶜ. Check |A ∪ B| with inclusion-exclusion.</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">A ∪ B = {"{1,2,3,4,5,6}"}; A ∩ B = {"{3,4}"}; A − B = {"{1,2}"}; B − A = {"{5,6}"}; Aᶜ = {"{5,6,7,8}"}. Check: |A| + |B| − |A ∩ B| = 4 + 4 − 2 = 6, matching |A ∪ B| = 6.</p>
          </div>
          <div>
            <p className="text-sm text-white">Q2: Prove for all sets A and B: (A − B) ∪ (A ∩ B) = A. Use named identities, not a Venn diagram.</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">(A − B) ∪ (A ∩ B) = (A ∩ Bᶜ) ∪ (A ∩ B) = A ∩ (Bᶜ ∪ B) = A ∩ (B ∪ Bᶜ) = A ∩ U = A.</p>
            <p className="mt-1 text-xs text-[#9C93B3]">Meaning: split A into the part outside B and the part inside B, and you recover A.</p>
          </div>
        </div>
      </Panel>
    </div>
  );
}


