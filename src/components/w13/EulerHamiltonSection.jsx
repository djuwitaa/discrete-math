import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "./CampusMap";

export default function EulerHamiltonSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Euler and Hamilton">
        Every road once, or every place once?
      </PageHeader>

      <Panel>
        <SectionTitle title="The Königsberg bridge puzzle">
          Four land areas, seven bridges. Can you walk across every bridge exactly once and return to where you started?
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Euler's trick: shrink each land area to a dot and each bridge to a line. The degrees: A = 5, B = 3, C = 3, D = 3. All four are odd!</p>
      </Panel>

      <Panel>
        <SectionTitle title="Euler paths and circuits: the degree rule">
          An Euler circuit contains every edge and returns to the start; an Euler path contains every edge but starts and ends at different vertices.
        </SectionTitle>
        <DataTable
          rows={[
            ["Odd-degree vertices (connected multigraph)", "Result", "Where to start"],
            ["0", "Euler circuit", "Anywhere"],
            ["2", "Euler path, no circuit", "At one odd vertex, end at the other"],
            ["More than 2", "Neither", "Impossible"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">Why even degrees? Every time you pass through a vertex you use 2 edges: one to enter, one to leave. So Königsberg (4 odd vertices) has no Euler path at all.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Walk every campus path once">
          Odd vertices: B and E only. An Euler path goes from B to E using 9 edges.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <CampusMap highlight={[["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"], ["C", "D"], ["C", "E"], ["D", "E"], ["D", "F"], ["E", "F"]]} showWeights={false} />
          <p className="font-mono text-sm text-[#F4B942]">B → A → C → B → D → C → E → D → F → E</p>
        </div>
        <p className="mt-3 text-sm text-[#9C93B3]">Trace it with your finger and cross out each edge. Can you find a different Euler path?</p>
      </Panel>

      <Panel>
        <SectionTitle title="Building an Euler circuit: find and splice loops">
          Make any circuit, find a loop in the rest, splice it in.
        </SectionTitle>
        <p className="mt-3 font-mono text-sm text-[#F4B942]">a, b, c, a → splice c, d, e, c → a, b, c, d, e, c, a</p>
        <p className="mt-2 text-sm text-[#9C93B3]">Applications: postman and garbage-truck routes, network testing, DNA sequencing.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Hamilton paths and circuits: every vertex once">
          A Hamilton path passes through every vertex exactly once. A Hamilton circuit also returns to the start.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <CampusMap highlight={[["A", "B"], ["B", "D"], ["D", "F"], ["F", "E"], ["E", "C"], ["C", "A"]]} showWeights={false} />
          <p className="font-mono text-sm text-[#F4B942]">A → B → D → F → E → C → A</p>
        </div>
        <DataTable
          rows={[
            ["", "Euler", "Hamilton"],
            ["Visits once", "every edge", "every vertex"],
            ["Easy test?", "Yes: degrees", "No simple test known"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">Dirac (sufficient):</strong> n ≥ 3, every degree ≥ n/2 ⇒ a Hamilton circuit exists. <strong className="text-[#E4D9FF]">Ore:</strong> deg(u) + deg(v) ≥ n for every non-adjacent pair. The general problem is NP-complete.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Application: a Gray code is exactly a Hamilton circuit in the n-cube, so neighbouring numbers differ in only 1 bit.</p>
      </Panel>
    </div>
  );
}
