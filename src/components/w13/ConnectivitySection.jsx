import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "./CampusMap";

export default function ConnectivitySection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Connectivity">
        Walking along edges, and what breaks a network.
      </PageHeader>

      <Panel>
        <SectionTitle title="Paths and circuits">
          A path of length n from u to v is a sequence of n edges that leads from u to v. It is a circuit if u = v and n &gt; 0. A path or circuit is simple if it never repeats an edge.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <CampusMap highlight={[["A", "C"], ["C", "B"], ["B", "D"], ["D", "F"]]} showWeights={false} />
          <DataTable
            rows={[
              ["Sequence", "Verdict"],
              ["A, C, B, D, F", "Simple path, length 4 (gold)"],
              ["B, C, D, B", "Simple circuit, length 3"],
              ["A, B, C, A, B", "Path, not simple (AB twice)"],
              ["A, D, F", "Not a path (no edge AD)"],
            ]}
          />
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Connected graphs and components">
          An undirected graph is connected if there is a path between every pair of distinct vertices. A connected component is a maximal connected subgraph.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Connected = one island. Components = the separate islands. In a connected undirected graph there is a simple path between every pair of vertices.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Cut vertices and cut edges: weak points">
          A cut vertex (articulation point) or cut edge (bridge) is one whose removal creates more components.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Cut vertex</p><p className="mt-1 text-[#C9BFE3]">Removing it (with its edges) creates more components.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Cut edge (bridge)</p><p className="mt-1 text-[#C9BFE3]">Removing it creates more components.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#9C93B3]">In a network, these are the router and the cable that must never fail.</p>
      </Panel>

      <Panel>
        <SectionTitle title="How strong is a network? κ and λ">
          <span className="font-mono text-[#F4B942]">κ(G)</span> = vertex connectivity, <span className="font-mono text-[#F4B942]">λ(G)</span> = edge connectivity.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Always: κ(G) ≤ λ(G) ≤ minimum degree. Bow-tie: κ = 1, λ = 1. Ring C5: κ = 2, λ = 2. Complete K4: κ = 3, λ = 3.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">Directed:</strong> strongly connected = a directed path both ways between every pair; weakly connected = connected once you ignore arrow directions.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Counting paths with matrix powers">
          The (i, j) entry of Aʳ = number of paths of length r from vᵢ to vⱼ.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-3 gap-3 font-mono text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">A (length 1)</p><MatrixInline rows={[[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 1], [0, 1, 1, 0]]} /></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">A² (length 2)</p><MatrixInline rows={[[2, 0, 0, 2], [0, 2, 2, 0], [0, 2, 2, 0], [2, 0, 0, 2]]} /></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">A⁴ (length 4)</p><MatrixInline rows={[[8, 0, 0, 8], [0, 8, 8, 0], [0, 8, 8, 0], [8, 0, 0, 8]]} /></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Check: length 2 from a to d = a,b,d and a,c,d, so 2, matching A².</p>
      </Panel>
    </div>
  );
}

function MatrixInline({ rows }) {
  return (
    <div className="inline-block">
      {rows.map((row, i) => (
        <div key={i} className="flex">
          {row.map((v, j) => <div key={j} className={`m-0.5 h-6 w-6 flex items-center justify-center rounded text-xs ${v ? "bg-[#7C3AED] text-white" : "bg-[#130E20] text-[#5B5470]"}`}>{v}</div>)}
        </div>
      ))}
    </div>
  );
}
