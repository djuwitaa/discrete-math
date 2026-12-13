import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "./CampusMap";

const STEPS = [
  { labels: { A: 0, B: "∞", C: "∞", D: "∞", E: "∞", F: "∞" }, locked: [], hl: [], note: "Start: only A has a known distance, A = 0." },
  { labels: { A: 0, B: 4, C: 2, D: "∞", E: "∞", F: "∞" }, locked: ["A"], hl: [["A", "B"], ["A", "C"]], note: "Lock A (0). From A: B = 0+4 = 4, C = 0+2 = 2. Next: C." },
  { labels: { A: 0, B: 3, C: 2, D: 10, E: 12, F: "∞" }, locked: ["A", "C"], hl: [["A", "C"], ["C", "B"], ["C", "D"], ["C", "E"]], note: "Lock C (2). B improves to 2+1 = 3. D = 2+8 = 10, E = 2+10 = 12. Next: B." },
  { labels: { A: 0, B: 3, C: 2, D: 8, E: 12, F: "∞" }, locked: ["A", "C", "B"], hl: [["A", "C"], ["C", "B"], ["B", "D"]], note: "Lock B (3). D improves to 3+5 = 8 < 10. Next: D." },
  { labels: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 14 }, locked: ["A", "C", "B", "D"], hl: [["A", "C"], ["C", "B"], ["B", "D"], ["D", "E"], ["D", "F"]], note: "Lock D (8). E improves to 8+2 = 10 < 12. F = 8+6 = 14. Next: E." },
  { labels: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 13 }, locked: ["A", "C", "B", "D", "E"], hl: [["A", "C"], ["C", "B"], ["B", "D"], ["D", "E"], ["E", "F"]], note: "Lock E (10). F improves to 10+3 = 13 < 14. Next: F." },
  { labels: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 13 }, locked: ["A", "B", "C", "D", "E", "F"], hl: [["A", "C"], ["C", "B"], ["B", "D"], ["D", "E"], ["E", "F"]], note: "Lock F (13). Shortest path A → C → B → D → E → F, length 13." },
];

function Dijkstra() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setI(Math.min(STEPS.length - 1, i + 1))} disabled={i >= STEPS.length - 1} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">Next step</button>
        <button onClick={() => setI(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3]">step {i} of {STEPS.length - 1}</span>
      </div>
      <div className="mt-3 grid md:grid-cols-2 gap-4 items-center">
        <CampusMap highlight={s.hl} />
        <div>
          <div className="overflow-x-auto rounded-lg border border-[#211934]">
            <table className="w-full font-mono text-sm text-center border-collapse">
              <thead className="bg-[#1A1330] text-[#F4B942]"><tr><th className="p-2">Vertex</th><th className="p-2">Label</th><th className="p-2">Locked</th></tr></thead>
              <tbody>
                {["A", "B", "C", "D", "E", "F"].map((v) => (
                  <tr key={v} className="border-t border-[#2A2140]">
                    <td className={`p-2 ${s.locked.includes(v) ? "text-[#F4B942]" : "text-[#E4D9FF]"}`}>{v}</td>
                    <td className="p-2 text-[#C9BFE3]">{s.labels[v]}</td>
                    <td className="p-2">{s.locked.includes(v) ? <span className="text-[#4ADE80]">✓</span> : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-[#C9BFE3]">{s.note}</p>
        </div>
      </div>
    </div>
  );
}

export default function ShortestPathSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Shortest paths">
        Weighted graphs, Dijkstra, and the travelling salesperson.
      </PageHeader>

      <Panel>
        <SectionTitle title="Weighted graphs">
          A graph with a number (weight) assigned to each edge. The length of a path is the sum of the weights on its edges.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Each road has a price tag: distance, time, or money. "Shortest" means smallest total. Some A-to-F routes: A,B,D,F = 15, A,C,E,F = 15, A,C,B,D,F = 14, A,C,B,D,E,F = 13.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Dijkstra's algorithm, step by step (Gate A to Dorm F)">
          Greedy: repeatedly lock the unvisited vertex with the smallest label, then relax its neighbours.
        </SectionTitle>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4"><Dijkstra /></div>
      </Panel>

      <Panel>
        <SectionTitle title="Why it works, and how fast">
          Correctness: suppose v has the smallest unlocked label. Any other route to v must leave the locked region through a vertex whose label is already at least as large, and with positive weights it can only grow afterwards. So v's label cannot be beaten.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Cost: at most n − 1 rounds, each finding the minimum and updating labels, so O(n²). A priority queue is faster on sparse graphs. Condition: all weights must be positive.</p>
        <p className="mt-2 text-sm text-[#9C93B3]">Discuss: your map app shows the "fastest" route. What could the weights be? What happens if traffic changes the weights while you drive?</p>
      </Panel>

      <Panel>
        <SectionTitle title="The travelling salesperson problem (TSP)">
          In a complete weighted graph, find a Hamilton circuit with minimum total weight.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942]">
          <p>Best of 12 tours: Detroit → Toledo → Kalamazoo → Grand Rapids → Saginaw → Detroit</p>
          <p>58 + 133 + 56 + 113 + 98 = 458 miles</p>
        </div>
        <DataTable
          rows={[
            ["Cities n", "Tours (n−1)!/2"],
            ["5", "12"],
            ["10", "181,440"],
            ["25", "≈ 3.1 × 10²³"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">No fast exact method is known, so we approximate.</p>
      </Panel>
    </div>
  );
}

