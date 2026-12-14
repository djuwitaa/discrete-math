import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "../w13/CampusMap";

const ROADMAP = [
  "What is a tree?",
  "Search, decisions, codes, games",
  "Tree traversal",
  "Spanning trees",
  "Minimum spanning trees",
  "Quiz",
];

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Introduction to trees">
        Connected graphs with no circuits at all.
      </PageHeader>

      <Panel>
        <SectionTitle title="Start here: what a tree is and why it matters">
          A tree is the simplest connected structure: every place is reachable, and there is no wasted loop.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">DEFINITION</p><p className="mt-1 text-sm text-[#C9BFE3]">A tree is a connected undirected graph with no simple circuit. Equivalently, between every pair of vertices there is exactly one simple path. A forest is a collection of trees.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">WHY IT MATTERS</p><p className="mt-1 text-sm text-[#C9BFE3]">Trees model hierarchies and minimal connections: file folders, organisation charts, decision procedures, parse trees, and the cheapest way to connect a set of sites without a redundant link.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">THE GOAL</p><p className="mt-1 text-sm text-[#C9BFE3]">Recognise a tree, count its vertices, edges and leaves, traverse it, build a spanning tree, and find a minimum spanning tree with Kruskal or Prim.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">WHERE IT IS USED</p><p className="mt-1 text-sm text-[#C9BFE3]">File systems, XML/HTML parsing, decision trees in machine learning, network design, compression codes, game trees, and database indexes.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What you will learn in this topic" />
        <ol className="mt-4 grid sm:grid-cols-2 gap-2">
          {ROADMAP.map((t, i) => (
            <li key={t} className="flex gap-2 text-sm text-[#C9BFE3]"><span className="font-mono text-[#B48CFF]">{i + 1}</span>{t}</li>
          ))}
        </ol>
      </Panel>

      <Panel>
        <SectionTitle title="Bridge: from graphs to trees">
          The campus map has 9 edges and many circuits. Remove 4 edges: 5 remain, no circuit. What remains still connects every place with no wasted edge. That is a tree.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <CampusMap showWeights={false} />
          <CampusMap highlight={[["A", "C"], ["B", "C"], ["B", "D"], ["D", "E"], ["E", "F"]]} showWeights={false} />
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What exactly is a tree?">
          A tree is a connected undirected graph with no simple circuits. A forest is a graph with no simple circuits that may be disconnected; each component is a tree.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">In simple words: one piece + no loops of any kind = tree. Several such pieces = forest.</p>
      </Panel>

      <Panel>
        <SectionTitle title="One and only one path">
          An undirected graph is a tree ⇔ there is a unique simple path between any two vertices.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Tree ⇒ unique: connected gives at least one path; a second path would form a circuit. Unique ⇒ tree: a path always exists (connected); a circuit would give two different paths between two of its vertices.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Rooted trees: pick a top">
          A rooted tree has one vertex chosen as root and every edge directed away from it. Different roots give different rooted trees. Think of picking up a net by one knot and letting it hang.
        </SectionTitle>
        <DataTable
          rows={[
            ["Term", "Meaning", "Example"],
            ["Root", "The top vertex", "a"],
            ["Parent / child", "Directly above / below", "d is parent of g"],
            ["Siblings", "Same parent", "h and i"],
            ["Leaf", "No children", "c, e, f, h, i"],
            ["Internal vertex", "Has children", "a, b, d, g"],
            ["Subtree at v", "v plus its descendants", "at d: d, g, h, i"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="m-ary trees, levels, height, balance" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">m-ary</p><p className="mt-1 text-[#C9BFE3]">Every internal vertex has at most m children. Full: exactly m. Binary: m = 2.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Level & height</p><p className="mt-1 text-[#C9BFE3]">Level of v = length of the path from the root. Height = largest level.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Balanced</p><p className="mt-1 text-[#C9BFE3]">Height h: all leaves at level h or h − 1.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Counting rules for trees" />
        <DataTable
          rows={[
            ["Rule", "Formula", "Quick example"],
            ["Tree with n vertices", "edges = n − 1", "6 campus places → 5 edges"],
            ["Full m-ary tree, i internal vertices", "n = m·i + 1", "m = 2, i = 3 → n = 7"],
            ["Leaves in a full m-ary tree", "l = (m − 1)·i + 1", "m = 2, i = 3 → l = 4"],
            ["m-ary tree of height h", "at most mʰ leaves", "m = 2, h = 3 → 8 leaves"],
            ["Height needed for l leaves", "h ≥ ⌈logₘ l⌉", "l = 8, m = 3 → h ≥ 2"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">Why n − 1: every vertex except the root has exactly one edge to its parent.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Trees as models">
          Organisation charts (edge = "directly supervises"), file systems (folders = internal vertices, files = leaves), and molecules (butane C4H10 has 14 vertices and 13 edges; two different trees give butane and isobutane).
        </SectionTitle>
      </Panel>
    </div>
  );
}

