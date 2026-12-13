import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "../w13/CampusMap";

const KRUSKAL = [
  { hl: [], note: "Sort edges by weight: BC 1, AC 2, DE 2, EF 3, AB 4, BD 5, DF 6, CD 8, CE 10." },
  { hl: [["B", "C"]], note: "1. Take BC (1). Total 1." },
  { hl: [["B", "C"], ["A", "C"]], note: "2. Take AC (2). Total 3." },
  { hl: [["B", "C"], ["A", "C"], ["D", "E"]], note: "3. Take DE (2). Total 5." },
  { hl: [["B", "C"], ["A", "C"], ["D", "E"], ["E", "F"]], note: "4. Take EF (3). Total 8." },
  { hl: [["B", "C"], ["A", "C"], ["D", "E"], ["E", "F"]], note: "5. AB (4) would close circuit A-B-C. Reject. Total 8." },
  { hl: [["B", "C"], ["A", "C"], ["D", "E"], ["E", "F"], ["B", "D"]], note: "6. Take BD (5). Done! MST = {BC, AC, DE, EF, BD}, total 13." },
];

function Kruskal() {
  const [i, setI] = useState(0);
  const s = KRUSKAL[i];
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setI(Math.min(KRUSKAL.length - 1, i + 1))} disabled={i >= KRUSKAL.length - 1} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">Next step</button>
        <button onClick={() => setI(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3]">step {i} of {KRUSKAL.length - 1}</span>
      </div>
      <div className="mt-3 grid md:grid-cols-2 gap-4 items-center">
        <CampusMap highlight={s.hl} />
        <p className="text-sm text-[#C9BFE3]">{s.note}</p>
      </div>
    </div>
  );
}

export default function MstSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Minimum spanning trees">
        Kruskal and Prim.
      </PageHeader>

      <Panel>
        <SectionTitle title="Minimum spanning tree (MST)">
          A minimum spanning tree in a connected weighted graph is a spanning tree with the smallest possible sum of edge weights. Connect all buildings with cable at the lowest total price.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">We need exactly n − 1 = 5 edges, no circuit, minimum total. Both algorithms are greedy.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Kruskal's algorithm, step by step">
          Sort edges, take the cheapest remaining edge, reject it if it closes a circuit, stop after n − 1 edges.
        </SectionTitle>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4"><Kruskal /></div>
      </Panel>

      <Panel>
        <SectionTitle title="Prim's algorithm: grow one tree">
          Start with the cheapest edge, then repeatedly add the cheapest edge touching the tree that does not form a circuit. On the campus map: BC (1), AC (2), BD (5), DE (2), EF (3) → total 13.
        </SectionTitle>
        <p className="mt-2 text-sm text-[#C9BFE3]">Note: at step 3, DE costs only 2 but does not touch the tree yet, so BD (5) is chosen. Prim was first described by Vojtěch Jarník in 1930.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Kruskal vs Prim" />
        <DataTable
          rows={[
            ["", "Kruskal", "Prim"],
            ["Picks", "Cheapest edge anywhere", "Cheapest edge touching the tree"],
            ["While running", "Can be a forest", "Always one tree"],
            ["Reject if", "It forms a circuit", "It forms a circuit"],
            ["Complexity", "O(m log m)", "O(m log n)"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Common trap: MST is not shortest path">
          Dijkstra finds the cheapest route from one start. Kruskal/Prim find the cheapest way to connect everyone. On the campus map both happen to give the same 5 edges; that is a coincidence of those weights.
        </SectionTitle>
      </Panel>
    </div>
  );
}
