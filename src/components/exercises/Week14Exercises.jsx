import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week14Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={14}
        title="Graphs & Trees - Practice"
        intro="Each problem follows Given / Asked / Solution. Count degrees, run Dijkstra, and apply Euler's formula step by step."
      />

      <GroupTitle>1. Graph vocabulary and storage</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Handshake theorem"
        given={["A simple graph G has 6 vertices with degrees 2, 2, 3, 3, 4, 4."]}
        asked={["How many edges does G have?"]}
        steps={[
          { title: "Sum the degrees", formula: "Σ deg = 2 + 2 + 3 + 3 + 4 + 4 = 18" },
          { title: "Handshake theorem", text: "The sum of degrees equals twice the number of edges.", formula: "Σ deg = 2e  →  18 = 2e  →  e = 9" },
        ]}
        answer="9 edges."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Adjacency matrix"
        given={["A graph with vertices A, B, C and edges A–B and B–C."]}
        asked={["Write its adjacency matrix."]}
        steps={[
          { title: "Fill the matrix", text: "Entry (i, j) is 1 if there is an edge, 0 otherwise. No loops.", formula: "    A  B  C\nA [ 0  1  0 ]\nB [ 1  0  1 ]\nC [ 0  1  0 ]" },
          { title: "Symmetric?", text: "For an undirected graph the matrix is symmetric (entry (i,j) = entry (j,i)).", formula: "Yes, symmetric ✓" },
        ]}
        answer="A 3×3 symmetric matrix with 1s at (A,B), (B,A), (B,C), (C,B)."
      />

      <GroupTitle>2. Shortest paths and special circuits</GroupTitle>

      <ExerciseItem
        tag="QUESTION 3"
        title="Shortest path (Dijkstra)"
        given={["Weighted graph: A–B (2), A–C (5), B–C (1), B–D (4), C–D (1)."]}
        asked={["Find the shortest path from A to D."]}
        steps={[
          { title: "Start at A", text: "Tentative distances: A = 0, B = 2, C = 5.", formula: "A(0), B(2), C(5)" },
          { title: "Visit B", text: "Relax B's neighbours: C via B = 2 + 1 = 3 < 5, D via B = 2 + 4 = 6.", formula: "C(3), D(6)" },
          { title: "Visit C", text: "Relax C's neighbours: D via C = 3 + 1 = 4 < 6.", formula: "D(4) ✓" },
          { title: "Path", text: "Trace back: D ← C ← B ← A.", formula: "A → B → C → D,  total = 2 + 1 + 1 = 4" },
        ]}
        answer="Shortest path A → B → C → D with weight 4."
      />

      <ExerciseItem
        tag="QUESTION 4"
        title="Euler vs Hamilton"
        given={["A graph where every vertex has even degree but there is no cycle visiting each vertex exactly once."]}
        asked={["Does it have an Euler circuit? A Hamilton circuit?"]}
        steps={[
          { title: "Euler circuit", text: "An Euler circuit exists iff every vertex has even degree (and the graph is connected).", formula: "Even degrees → Euler circuit ✓" },
          { title: "Hamilton circuit", text: "There is no simple necessary-and-sufficient condition; it is about visiting each vertex once.", formula: "No such cycle → no Hamilton circuit ✗" },
        ]}
        answer="It has an Euler circuit but no Hamilton circuit."
      />

      <GroupTitle>3. Planar graphs and trees</GroupTitle>

      <ExerciseItem
        tag="QUESTION 5"
        title="Euler's formula for planar graphs"
        given={["A connected planar graph with v = 5 vertices and e = 7 edges."]}
        asked={["How many regions (faces) does it have?"]}
        steps={[
          { title: "Euler's formula", formula: "v − e + f = 2" },
          { title: "Solve for f", formula: "5 − 7 + f = 2  →  f = 4" },
        ]}
        answer="4 regions (including the outer region)."
      />

      <ExerciseItem
        tag="QUESTION 6"
        title="Minimum spanning tree (Kruskal)"
        given={["Edges: A–B (1), C–D (2), A–C (3), B–D (4), B–C (5)."]}
        asked={["Find a minimum spanning tree and its total weight."]}
        steps={[
          { title: "Sort edges by weight", formula: "A–B (1), C–D (2), A–C (3), B–D (4), B–C (5)" },
          { title: "Add smallest, skip cycles", text: "Add A–B (1), C–D (2), A–C (3). B–D and B–C would close a cycle, so skip them.", formula: "MST = {A–B, C–D, A–C}" },
          { title: "Total weight", formula: "1 + 2 + 3 = 6" },
        ]}
        answer="MST weight = 6 (edges A–B, C–D, A–C)."
      />

      <ExerciseItem
        tag="QUESTION 7"
        title="Tree edge count"
        given={["A tree T with n = 8 vertices."]}
        asked={["How many edges does T have?"]}
        steps={[
          { title: "Tree property", text: "A tree is connected and acyclic; it has exactly n − 1 edges.", formula: "e = n − 1 = 8 − 1 = 7" },
        ]}
        answer="7 edges."
      />
    </div>
  );
}
