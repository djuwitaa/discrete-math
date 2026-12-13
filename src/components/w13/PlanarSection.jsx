import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

export default function PlanarSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Planar graphs">
        Circuit boards, roads, and three houses.
      </PageHeader>

      <Panel>
        <SectionTitle title="Planar graphs">
          A graph is planar if it can be drawn in the plane without any edges crossing.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">The question is not "is this picture crossing-free?" but "can we redraw it so nothing crosses?". K4 can be drawn with a crossing, but it can also be redrawn without one, so K4 is planar. Q3 (the cube) is planar too.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Three houses, three utilities">
          Connect every house to every utility with no crossing lines.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Why it fails: H1, H2, W and G form a closed loop with an inside and outside. Placing H3 inside or outside, its links split that region again, and the last utility always ends up cut off from one house. So K3,3 is NOT planar.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Euler's formula: count the regions">
          <span className="font-mono text-base sm:text-lg text-[#F4B942]">r = e − v + 2</span>
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Campus map: v = 6, e = 9, so r = 9 − 6 + 2 = 5 regions (the outer area counts). Another: 20 vertices each of degree 3 → e = 60/2 = 30, so r = 30 − 20 + 2 = 12.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Quick tests for non-planarity" />
        <DataTable
          rows={[
            ["Graph", "v", "e", "Test", "Conclusion"],
            ["K5", "5", "10", "10 ≤ 3·5−6 = 9? No", "Not planar"],
            ["K3,3 (first test)", "6", "9", "9 ≤ 12? Yes", "Inconclusive"],
            ["K3,3 (no triangles)", "6", "9", "9 ≤ 2·6−4 = 8? No", "Not planar"],
            ["Campus map", "6", "9", "9 ≤ 12? Yes", "Passes (we drew it)"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">Corollaries: connected planar simple graph (v ≥ 3) ⇒ e ≤ 3v − 6; no triangles ⇒ e ≤ 2v − 4. Every connected planar simple graph has a vertex of degree at most 5.</p>
        <p className="mt-2 text-sm text-[#9C93B3]">Careful with logic: failing the inequality proves non-planar; passing it proves nothing.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Kuratowski's theorem">
          A graph is nonplanar iff it contains a subgraph homeomorphic to K5 or K3,3.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">An elementary subdivision replaces an edge {"{u, v}"} by a new vertex w and edges {"{u, w}"}, {"{w, v}"}. In simple words: every non-planar graph hides one of two "troublemakers", possibly with extra dots on their edges.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Checkpoint" />
        <div className="mt-3 space-y-3 text-sm text-[#C9BFE3]">
          <p><strong className="text-[#E4D9FF]">1.</strong> A graph has 7 vertices, each of degree 4. How many edges? <span className="font-mono text-[#F4B942]">2m = 7×4 = 28, so m = 14.</span></p>
          <p><strong className="text-[#E4D9FF]">2.</strong> Why can the Königsberg walk never work, even without returning? <span className="font-mono text-[#F4B942]">All four vertices are odd; more than 2 odd vertices means no Euler path.</span></p>
          <p><strong className="text-[#E4D9FF]">3.</strong> Remove edges from the campus map until no circuit remains but everything stays connected. How many edges are left? <span className="font-mono text-[#F4B942]">A spanning tree has v − 1 = 5 edges.</span></p>
        </div>
      </Panel>
    </div>
  );
}
