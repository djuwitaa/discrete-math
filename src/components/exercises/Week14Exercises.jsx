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
        scenario={[
          "A network administrator is auditing a small office network. The monitoring tool reports the number of connections touching each of the six devices, but the monthly bill is charged per cable, not per connection. The administrator needs to convert the degree list into a cable count without redrawing the network.",
        ]}
        given={["A simple graph G has 6 vertices with degrees 2, 2, 3, 3, 4, 4.", "The graph is simple: no loops and no repeated edges."]}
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
        scenario={[
          "A student is writing a tiny navigation program for a three-room building. Room A connects to B, and B connects to C, with no other doors. Before coding the lookup table, the student must decide how to store the connections as a matrix and check what symmetry means for an undirected hallway.",
        ]}
        given={["A graph with vertices A, B, C and edges A–B and B–C.", "The graph is undirected and has no loops."]}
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
        scenario={[
          "A delivery driver needs the cheapest route from the depot A to the customer at D. The roads have different toll costs, and some short-looking routes are expensive. Dijkstra's algorithm is the dispatcher's tool: settle the closest unvisited node, relax its neighbours, and keep a table of tentative distances.",
        ]}
        given={["Weighted graph: A–B (2), A–C (5), B–C (1), B–D (4), C–D (1).", "All edge weights are positive."]}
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
        scenario={[
          "A tour guide is planning a walking route through a small town. Every street must be walked exactly once, which is an Euler circuit question. A colleague also asks whether the route can visit every landmark exactly once, which is a Hamilton circuit question. The graph happens to answer yes to the first and no to the second.",
        ]}
        given={["A graph where every vertex has even degree but there is no cycle visiting each vertex exactly once.", "The graph is connected."]}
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
        scenario={[
          "An architect sketches a floor plan as a connected planar graph and counts 5 junctions and 7 corridors. A client asks how many rooms the plan creates, including the outside area. Euler's formula answers the question directly, without the drawing.",
        ]}
        given={["A connected planar graph with v = 5 vertices and e = 7 edges.", "Faces include the outer (unbounded) region."]}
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
        scenario={[
          "A city planner must connect four neighbourhoods A, B, C, D with fiber cable at minimum cost. Several cable routes are possible, and the planner wants to avoid paying for a redundant loop. Kruskal's algorithm sorts the routes by price and adds each one only when it does not create a cycle.",
        ]}
        given={["Edges: A–B (1), C–D (2), A–C (3), B–D (4), B–C (5).", "The graph is connected and undirected."]}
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
        scenario={[
          "A file system is organised as a tree: one root folder, and every folder below it has exactly one parent. The administrator knows there are 8 folders and wants to predict how many parent links the structure must contain before opening the diagram.",
        ]}
        given={["A tree T with n = 8 vertices.", "A tree is connected and has no cycles."]}
        asked={["How many edges does T have?"]}
        steps={[
          { title: "Tree property", text: "A tree is connected and acyclic; it has exactly n − 1 edges.", formula: "e = n − 1 = 8 − 1 = 7" },
        ]}
        answer="7 edges."
      />
    </div>
  );
}
