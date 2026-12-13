import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

function MatrixGrid({ rows, rowLabels, colLabels }) {
  return (
    <div className="inline-block font-mono text-sm">
      <div className="grid" style={{ gridTemplateColumns: `2.5rem repeat(${colLabels.length}, 2.2rem)` }}>
        <div />
        {colLabels.map((c) => <div key={c} className="text-center text-[#9C93B3]">{c}</div>)}
      </div>
      {rows.map((row, i) => (
        <div key={i} className="grid" style={{ gridTemplateColumns: `2.5rem repeat(${colLabels.length}, 2.2rem)` }}>
          <div className="text-[#9C93B3] self-center">{rowLabels[i]}</div>
          {row.map((v, j) => <div key={j} className={`m-0.5 h-7 flex items-center justify-center rounded ${v ? "bg-[#7C3AED] text-white font-semibold" : "bg-[#130E20] text-[#5B5470]"}`}>{v}</div>)}
        </div>
      ))}
    </div>
  );
}

function BipartiteDigraph() {
  const left = [["1", 30], ["2", 65], ["3", 100]];
  const right = [["DM", 30], ["DB", 100]];
  const arrows = [[30, 30], [30, 100], [65, 30], [100, 100]];
  return (
    <svg viewBox="0 0 200 130" className="w-full max-w-xs h-auto">
      <defs><marker id="barr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#F4B942" /></marker></defs>
      {left.map(([l, y]) => <g key={l}><circle cx="45" cy={y} r="15" fill="#1A1330" stroke="#B48CFF" /><text x="45" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text></g>)}
      {right.map(([l, y]) => <g key={l}><circle cx="150" cy={y} r="15" fill="#1A1330" stroke="#4ADE80" /><text x="150" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text></g>)}
      {arrows.map(([y1, y2], i) => <line key={i} x1="60" y1={y1} x2="135" y2={y2} stroke="#F4B942" strokeWidth="2" markerEnd="url(#barr)" />)}
      <text x="45" y="120" textAnchor="middle" fill="#B48CFF" fontSize="11">A</text>
      <text x="150" y="120" textAnchor="middle" fill="#4ADE80" fontSize="11">B</text>
    </svg>
  );
}

export default function RelationViewsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 12 - RELATIONS AND ITS PROPERTIES" title="Relations: one idea, three views">
        R ⊆ A × B, and a R b means (a, b) ∈ R.
      </PageHeader>

      <Panel>
        <SectionTitle title="Students enrolled in courses">
          A = {"{1, 2, 3}"} (students), B = {"{DM, DB}"} (courses), R = "is enrolled in".
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-3 gap-4 items-center">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#E4D9FF]">
            <p className="text-xs text-[#9C93B3] mb-1">1 · Set of pairs</p>
            <p className="text-[#F4B942]">R = {"{"}</p>
            <p>(1, DM), (1, DB),</p>
            <p>(2, DM), (3, DB)</p>
            <p className="text-[#F4B942]">{"}"}</p>
            <p className="mt-1 text-xs text-[#9C93B3]">|R| = 4 of |A × B| = 6</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="text-xs text-[#9C93B3] mb-1">2 · Arrow diagram</p>
            <BipartiteDigraph />
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="text-xs text-[#9C93B3] mb-1">3 · 0/1 matrix</p>
            <MatrixGrid rows={[[1, 1], [1, 0], [0, 1]]} rowLabels={["1", "2", "3"]} colLabels={["DM", "DB"]} />
            <p className="mt-1 text-xs text-[#9C93B3]">rows = A, columns = B</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Same relation, three views! Row 1 has two 1s and 1 has two arrows: allowed here, but never in a function.</p>
      </Panel>

      <Panel>
        <SectionTitle title="A relation on one set: divides">
          R = {"{(a, b) ∈ A × A | a divides b}"}, A = {"{1, 2, 3, 4}"}.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#E4D9FF]">
            <p className="text-xs text-[#9C93B3] mb-1">AS PAIRS</p>
            <p>(1,1) (1,2) (1,3) (1,4)</p>
            <p>(2,2) (2,4)</p>
            <p>(3,3) (4,4)</p>
            <p className="mt-1 text-xs text-[#9C93B3]">|R| = 8</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="text-xs text-[#9C93B3] mb-1">AS A MATRIX (row = from, column = to)</p>
            <MatrixGrid rows={[[1, 1, 1, 1], [0, 1, 0, 1], [0, 0, 1, 0], [0, 0, 0, 1]]} rowLabels={["1", "2", "3", "4"]} colLabels={["1", "2", "3", "4"]} />
            <p className="mt-1 text-xs text-[#9C93B3]">Diagonal of 1s = every loop (a divides a).</p>
          </div>
        </div>
      </Panel>

      <CheatKey
        title="Cheat key: relations"
        tagline=""
        rows={[
          { label: "DEFINITIONS", value: "R ⊆ A × B (relation from A to B). a R b ⟺ (a, b) ∈ R. Relation on A: R ⊆ A × A." },
          { label: "VIEWS", value: "Set of pairs, digraph (arrow a → b, loop for (a,a)), 0/1 matrix (M[a][b] = 1 ⟺ (a,b) ∈ R)." },
          { label: "COUNTING", value: "2^(|A|·|B|) relations; 2^(n²) relations on A (n = |A|). |R| ≤ |A| · |B|." },
          { label: "FUNCTION?", value: "function = special relation: exactly one pair (a, ·) for every a. # functions = |B|^|A|, far fewer than 2^(|A|·|B|)." },
          { label: "OPS", value: "R⁻¹ flips every pair. S∘R: a R b and b S c gives (a, c). Relations are sets, so use ∪, ∩, −." },
        ]}
      />
    </div>
  );
}
