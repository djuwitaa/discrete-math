import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "./CampusMap";

const ROADMAP = [
  "What is a graph?",
  "Vocabulary and special graphs",
  "Storing and comparing graphs",
  "Connectivity",
  "Euler and Hamilton",
  "Shortest paths",
  "Planar graphs",
];

const LEGEND = [
  ["A", "Gate"],
  ["B", "Library"],
  ["C", "Lab"],
  ["D", "Canteen"],
  ["E", "Hall"],
  ["F", "Dorm"],
];

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 13 - GRAPHS" title="Graphs">
        Dots, lines, and the rules that decide which kind of graph you have.
      </PageHeader>

      <Panel>
        <SectionTitle title="Start here: what a graph is and why we model with one">
          Before algorithms, fix the object: dots for things, lines for relationships.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">DEFINITION</p><p className="mt-1 text-sm text-[#C9BFE3]">A graph G = (V, E) is a set of vertices V and a set of edges E. Each edge joins one or two vertices. A directed edge has an order: it starts at one vertex and ends at another.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">WHY IT MATTERS</p><p className="mt-1 text-sm text-[#C9BFE3]">Many questions are really connection questions: is there a route, what is the shortest route, which tasks must run first, who is in the same cluster? A graph strips away irrelevant detail and exposes those questions.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">THE GOAL</p><p className="mt-1 text-sm text-[#C9BFE3]">Model a story as a graph, choose the right graph type, compare graphs, test connectivity, recognise Euler and Hamilton paths, run shortest-path algorithms, and reason about planarity.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">WHERE IT IS USED</p><p className="mt-1 text-sm text-[#C9BFE3]">Maps and navigation, social networks, web search, dependency resolution, network routing, recommendation, circuit design, and scheduling.</p></div>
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
        <SectionTitle title="Meet our running example: the campus map">
          Numbers on lines = walking time in minutes.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <CampusMap />
          <div>
            <div className="grid grid-cols-2 gap-1 font-mono text-sm">
              {LEGEND.map(([v, name]) => <p key={v} className="text-[#C9BFE3]"><span className="text-[#B48CFF]">{v}</span> = {name}</p>)}
            </div>
            <div className="mt-4 space-y-1 text-sm text-[#9C93B3]">
              <p>We will keep asking:</p>
              <p>• Can I walk every path once?</p>
              <p>• What is the fastest route?</p>
              <p>• What is the cheapest cable network?</p>
            </div>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What is a graph?">
          A graph G = (V, E) consists of V, a nonempty set of vertices (nodes), and E, a set of edges. Each edge has one or two vertices, its endpoints.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">In simple words: draw dots for "things" and lines for "relationships between things". That picture is a graph. It has nothing to do with bar charts or line charts.</p>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>V = {"{u, v, w, x}"}</p>
          <p>E = {"{{u,v}, {v,w}, {w,x}, {u,x}, {v,x}}"}</p>
        </div>
        <p className="mt-2 text-sm text-[#9C93B3]">Only the connections matter. Move the dots anywhere and it is still the same graph.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Step by step: turn a story into a graph">
          "Ani, Budi, Citra and Dewi are in one class. Ani knows Budi and Citra. Citra knows Dewi."
        </SectionTitle>
        <ol className="mt-3 space-y-2 text-sm text-[#C9BFE3] list-decimal pl-5">
          <li><strong className="text-[#E4D9FF]">Read the story.</strong> The relationship is "knows each other".</li>
          <li><strong className="text-[#E4D9FF]">Pick the vertices.</strong> The things: 4 people.</li>
          <li><strong className="text-[#E4D9FF]">Pick the edges.</strong> 3 pairs: Ani-Budi, Ani-Citra, Citra-Dewi.</li>
        </ol>
        <p className="mt-3 text-sm text-[#9C93B3]">Modelling checklist: What are the dots? What does a line mean? Does direction matter?</p>
      </Panel>

      <Panel>
        <SectionTitle title="Undirected graphs: simple, multigraph, pseudograph" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Simple graph</p><p className="mt-1 text-[#C9BFE3]">At most one edge between two different vertices. No loops. Example: Facebook friendship.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Multigraph</p><p className="mt-1 text-[#C9BFE3]">Several edges may join the same pair. No loops. Example: two cables between the same servers.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Pseudograph</p><p className="mt-1 text-[#C9BFE3]">Multiple edges and loops allowed. Example: a server with a self-test link.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Directed graphs: when direction matters">
          A directed graph (digraph) has directed edges (arcs). Each is an ordered pair (u, v): it starts at u and ends at v.
        </SectionTitle>
        <p className="mt-2 text-sm text-[#C9BFE3]">The lines become arrows. "I follow you" does not mean "you follow me". Flavours: simple directed, directed multigraph, mixed graph.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Which graph do I have? Ask three questions" />
        <DataTable
          rows={[
            ["Type", "Edges", "Multiple edges?", "Loops?"],
            ["Simple graph", "Undirected", "No", "No"],
            ["Multigraph", "Undirected", "Yes", "No"],
            ["Pseudograph", "Undirected", "Yes", "Yes"],
            ["Simple directed graph", "Directed", "No", "No"],
            ["Directed multigraph", "Directed", "Yes", "Yes"],
            ["Mixed graph", "Both", "Yes", "Yes"],
          ]}
        />
        <p className="mt-3 text-xs text-[#9C93B3]">Terminology differs between books. Always check how an author defines a word.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Graph models" />
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">People & influence</p><p className="mt-1 text-[#C9BFE3]">Friendship = simple graph. Influence = directed (edge a → b means a can influence b).</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Calls, web, citations</p><p className="mt-1 text-[#C9BFE3]">Call graph = directed multigraph. Web graph = page → hyperlink. Citation = paper → "cites".</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Software dependencies</p><p className="mt-1 text-[#C9BFE3]">Precedence graph: arrow Si → Sj means Sj cannot run before Si finishes.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Transport, nature, language, sport</p><p className="mt-1 text-[#C9BFE3]">Airline routes, road networks, niche overlap, protein interaction, semantic networks, tournaments.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#9C93B3]">Same maths, different meanings. That is why graphs show up everywhere.</p>
      </Panel>
    </div>
  );
}

