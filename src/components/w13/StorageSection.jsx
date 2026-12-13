import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CodeBlock } from "../shared/CodeBlock";

function Matrix({ rows, rowLabels, colLabels }) {
  return (
    <div className="inline-block font-mono text-sm">
      <div className="grid" style={{ gridTemplateColumns: `2.5rem repeat(${colLabels.length}, 2.4rem)` }}>
        <div />
        {colLabels.map((c) => <div key={c} className="text-center text-[#9C93B3]">{c}</div>)}
      </div>
      {rows.map((row, i) => (
        <div key={i} className="grid" style={{ gridTemplateColumns: `2.5rem repeat(${colLabels.length}, 2.4rem)` }}>
          <div className="text-[#9C93B3] self-center">{rowLabels[i]}</div>
          {row.map((v, j) => <div key={j} className={`m-0.5 h-8 flex items-center justify-center rounded ${v ? "bg-[#7C3AED] text-white font-semibold" : "bg-[#130E20] text-[#5B5470]"}`}>{v}</div>)}
        </div>
      ))}
    </div>
  );
}

export default function StorageSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Storing and comparing graphs">
        How does a computer see a graph?
      </PageHeader>

      <Panel>
        <SectionTitle title="Adjacency list: each vertex keeps its contacts">
          It is the contact list on your phone, one list per person.
        </SectionTitle>
        <DataTable
          rows={[
            ["Vertex", "Adjacent vertices"],
            ["A", "B, C"],
            ["B", "A, C, D"],
            ["C", "A, B, D, E"],
            ["D", "B, C, E, F"],
            ["E", "C, D, F"],
            ["F", "D, E"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">For a directed graph, list only the terminal vertices of the arrows that start at each vertex.</p>
        <div className="mt-3">
          <CodeBlock title="python: adjacency list and degree" code={`edges = [("A","B"),("A","C"),("B","C"),("B","D"),\n         ("C","D"),("C","E"),("D","E"),("D","F"),("E","F")]\ngraph = {v: [] for v in "ABCDEF"}\nfor u, v in edges:\n    graph[u].append(v)\n    graph[v].append(u)      # undirected: add both ways\n\nfor v in graph:\n    print(v, graph[v], "degree =", len(graph[v]))`} />
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Adjacency matrix: build it step by step">
          <span className="font-mono text-[#F4B942]">aᵢⱼ = 1 if {"{vᵢ, vⱼ}"} is an edge, else 0</span>. Row = from, column = to.
        </SectionTitle>
        <div className="mt-3"><Matrix rows={[[0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 0], [0, 0, 0, 0]]} rowLabels={["a", "b", "c", "d"]} colLabels={["a", "b", "c", "d"]} /></div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Simple graph: symmetric with 0 on the diagonal. Row sum = degree. A different vertex order gives a different matrix.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Matrices with loops, multiple edges, direction">
          Entry = number of edges, so it can exceed 1. A loop sits on the diagonal. Undirected matrices are always symmetric; directed ones need not be.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-4 items-center">
          <div><p className="text-xs text-[#9C93B3] mb-1">Pseudograph (2 between a-b, loop at c)</p><Matrix rows={[[0, 2, 0], [2, 0, 1], [0, 1, 1]]} rowLabels={["a", "b", "c"]} colLabels={["a", "b", "c"]} /></div>
          <div><p className="text-xs text-[#9C93B3] mb-1">Directed graph (aᵢⱼ = arrows from vᵢ to vⱼ)</p><Matrix rows={[[0, 1, 0], [0, 0, 1], [1, 0, 0]]} rowLabels={["a", "b", "c"]} colLabels={["a", "b", "c"]} /></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Incidence matrix: vertices × edges">
          <span className="font-mono text-[#F4B942]">mᵢⱼ = 1</span> if edge eⱼ touches vertex vᵢ, else 0. A normal edge column has two 1s; a loop column has one.
        </SectionTitle>
        <div className="mt-3"><Matrix rows={[[1, 0, 1, 0], [1, 1, 0, 0], [0, 1, 0, 1], [0, 0, 1, 1]]} rowLabels={["v1", "v2", "v3", "v4"]} colLabels={["e1", "e2", "e3", "e4"]} /></div>
      </Panel>

      <Panel>
        <SectionTitle title="List or matrix? Pick the right tool" />
        <DataTable
          rows={[
            ["Question", "Adjacency list", "Adjacency matrix"],
            ["Memory used", "Grows with edges", "Always n² entries"],
            ["Is {u,v} an edge?", "Search a list: up to Θ(n)", "One look-up"],
            ["List neighbours of v", "Fast: read the list", "Scan a whole row"],
            ["Best for", "Sparse graphs (few edges)", "Dense graphs (many edges)"],
          ]}
        />
        <p className="mt-3 text-sm text-[#9C93B3]">A social network with 1,000,000 users and ~200 friends each: the lists hold ~200,000,000 entries; the matrix needs 1,000,000,000,000. The list wins by 5,000×.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Isomorphism: same shape, different names">
          Two simple graphs are isomorphic if there is a one-to-one correspondence between their vertices that preserves adjacency.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">In simple words: you can relabel and drag the dots of one graph until it looks exactly like the other.</p>
        <ol className="mt-3 space-y-1 text-sm text-[#C9BFE3] list-decimal pl-5">
          <li>Count vertices. Different? Not isomorphic.</li>
          <li>Count edges. Different? Stop.</li>
          <li>Compare degrees. The lists of degrees must match.</li>
          <li>Compare structure: triangles, circuit lengths, which degrees are neighbours.</li>
          <li>Build f and verify with adjacency matrices.</li>
        </ol>
        <p className="mt-3 text-sm text-[#C9BFE3]">Warning: passing all counts does NOT prove isomorphism. With n vertices there are n! possible matchings; for n = 10 that is 3,628,800.</p>
      </Panel>
    </div>
  );
}

