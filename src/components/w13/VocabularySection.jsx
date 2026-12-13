import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "./CampusMap";

export default function VocabularySection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Graph vocabulary">
        The words you need before we can solve problems.
      </PageHeader>

      <Panel>
        <SectionTitle title="Adjacent, incident, neighbourhood">
          u and v are adjacent if they are the endpoints of an edge e. That edge is incident with u and v.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <CampusMap highlight={[["C", "A"], ["C", "B"], ["C", "D"], ["C", "E"]]} showWeights={false} />
          <p className="text-sm text-[#C9BFE3]">Look at C: its neighbours are <span className="font-mono text-[#F4B942]">N(C) = {"{A, B, D, E}"}</span> (the gold edges are incident with C). F is not adjacent to C.</p>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Degree: how busy is a vertex?">
          The degree deg(v) of a vertex in an undirected graph is the number of edges incident with it. A loop counts twice.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-4 gap-3 text-sm">
          {[["deg 0", "isolated"], ["deg 1", "pendant"], ["deg 3", "a busy vertex"], ["loop +2", "adds 2 to the degree"]].map(([t, d]) => (
            <div key={t} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-mono text-[#F4B942]">{t}</p><p className="mt-1 text-[#9C93B3]">{d}</p></div>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Count the line ends touching the dot. In a niche overlap graph, degree = number of species that compete with this one.</p>
      </Panel>

      <Panel>
        <SectionTitle title="The handshaking theorem">
          <span className="font-mono text-base sm:text-lg text-[#F4B942]">2m = Σ deg(v)</span> (m = number of edges)
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Every edge has two ends, so it adds exactly 2 to the total degree. One handshake always involves two hands.</p>
        <DataTable
          rows={[
            ["Vertex", "A", "B", "C", "D", "E", "F", "Sum"],
            ["deg", "2", "3", "4", "4", "3", "2", "18"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">18 = 2 × 9, and the campus map has 9 edges. Example: 10 vertices each of degree 6 → sum 60, so m = 30 edges.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Consequence: odd-degree vertices come in pairs">
          Adding odd numbers gives an even result only if there is an even number of them.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">The campus map has exactly 2 odd vertices (B and E). Remember this for Euler paths. Can a graph have exactly 5 vertices of degree 3? No: 5 is an odd count.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Degrees in directed graphs">
          <span className="font-mono text-[#F4B942]">deg⁻(v)</span> = edges ending at v (in), <span className="font-mono text-[#F4B942]">deg⁺(v)</span> = edges starting at v (out). A loop adds 1 to each.
        </SectionTitle>
        <p className="mt-2 text-sm text-[#C9BFE3]">Theorem: sum of in-degrees = sum of out-degrees = number of edges. In social terms: in = followers coming in, out = accounts you follow.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Special graphs: complete, cycle, wheel" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Complete Kn</p><p className="mt-1 text-[#C9BFE3]">Every pair of distinct vertices is joined. Kn has n(n−1)/2 edges.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Cycle Cn</p><p className="mt-1 text-[#C9BFE3]">n ≥ 3 vertices in one ring. n edges.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Wheel Wn</p><p className="mt-1 text-[#C9BFE3]">A cycle Cn plus a centre joined to all. 2n edges.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="n-cubes (hypercubes)">
          Qn has 2ⁿ vertices, one per bit string of length n. Join two strings that differ in exactly one bit.
        </SectionTitle>
        <p className="mt-2 text-sm text-[#C9BFE3]">Q1 = 0—1, Q2 = the square 00,01,10,11, Q3 = the cube 000…111. Build Q(n+1): copy Qn twice, prefix 0 and 1, join twins.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Bipartite graphs: two teams">
          A simple graph is bipartite if V splits into two sets V1 and V2 so that every edge joins a vertex in V1 to one in V2.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Two teams; lines are only allowed between teams, never inside a team. C6 is bipartite; K3 is not (2 and 3 clash).</p>
        <p className="mt-2 text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">Two-colour test:</strong> colour one vertex gold, its neighbours teal, their neighbours gold, and so on. If two neighbours need the same colour, not bipartite. A graph is bipartite exactly when it has no circuit of odd length.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Matching: who gets which job?">
          A matching is a set of edges that share no vertex. A complete matching from V1 matches every vertex of V1.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">Hall's Marriage Theorem:</strong> a complete matching from V1 to V2 exists iff |N(A)| ≥ |A| for every subset A of V1. Every group of k people on one side must have at least k acceptable partners on the other side.</p>
      </Panel>
    </div>
  );
}

