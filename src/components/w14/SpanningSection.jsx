import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "../w13/CampusMap";

export default function SpanningSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Spanning trees">
        Depth-first search, breadth-first search, backtracking.
      </PageHeader>

      <Panel>
        <SectionTitle title="Spanning tree: keep everyone connected">
          A spanning tree of a simple graph G is a subgraph of G that is a tree containing every vertex of G.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Theorem: a simple graph is connected iff it has a spanning tree. Proof idea: while there is a circuit, delete one of its edges; the graph stays connected. 9 edges − 4 removed = 5 = n − 1.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Depth-first search (DFS): go deep first">
          Move to an unvisited neighbour (alphabetical). Stuck? Backtrack to the previous vertex.
        </SectionTitle>
        <p className="mt-3 font-mono text-base text-[#F4B942]">A → B → C → D → E → F</p>
        <div className="mt-3"><CampusMap highlight={[["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "F"]]} showWeights={false} /></div>
        <p className="mt-2 text-sm text-[#C9BFE3]">DFS tree is long and thin. Uses a stack (or recursion). Good for circuits, cut vertices, puzzles.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Breadth-first search (BFS): level by level">
          A queue is a waiting line: first in, first out. Finish all neighbours before going further.
        </SectionTitle>
        <p className="mt-3 font-mono text-base text-[#F4B942]">A → B, C → D, E → F</p>
        <div className="mt-3"><CampusMap highlight={[["A", "B"], ["A", "C"], ["B", "D"], ["C", "E"], ["D", "F"]]} showWeights={false} /></div>
        <p className="mt-2 text-sm text-[#C9BFE3]">BFS tree is short and wide. Uses a queue. Good for fewest edges from the start. Both run in O(e) on a connected graph (adjacency list).</p>
      </Panel>

      <Panel>
        <SectionTitle title="DFS or BFS?" />
        <DataTable
          rows={[
            ["", "DFS", "BFS"],
            ["Strategy", "Deep, then backtrack", "Level by level"],
            ["Data structure", "Stack / recursion", "Queue"],
            ["Good for", "Circuits, cut vertices, puzzles", "Fewest edges from the start"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Backtracking: try, detect a dead end, step back">
          Sum of subsets (target 39): add a number if the sum stays ≤ 39; dead end? drop the last number and try the next. 27 + 7 + 5 = 39.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Four queens: place queens column by column, row by row, abandoning a branch as soon as no safe square remains. The decision tree behind it: level k = choosing the row for the queen in column k. The same pattern solves graph colouring, mazes, and Sudoku.</p>
      </Panel>
    </div>
  );
}
