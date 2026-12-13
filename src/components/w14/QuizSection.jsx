import { Quiz } from "../shared/Quiz";
import { PageHeader } from "../shared/Proof";
import { CampusMap } from "../w13/CampusMap";

const QUESTIONS = [
  { q: "A graph has 8 vertices, each of degree 3. How many edges?", options: ["8", "12", "16", "24"], answer: 1, why: "Sum of degrees = 8 × 3 = 24 = 2m, so m = 12." },
  { q: "A connected graph has vertex degrees 2, 3, 2, 3, 4. What does it have?", options: ["An Euler circuit", "An Euler path but no Euler circuit", "Neither", "We cannot tell"], answer: 1, why: "Exactly two vertices have odd degree (the two 3s), so there is an Euler path." },
  { q: "Which statement about a simple undirected graph's adjacency matrix is FALSE?", options: ["It is symmetric", "Its diagonal is all zeros", "It is the same for every vertex ordering", "A row sum equals a degree"], answer: 2, why: "Reordering the vertices can change the matrix." },
  { q: "In the campus map, what is the shortest distance from A to D?", options: ["8", "9", "10", "12"], answer: 0, why: "A → C → B → D = 2 + 1 + 5 = 8." },
  { q: "A connected planar simple graph has 8 vertices and 12 edges. How many regions?", options: ["4", "5", "6", "7"], answer: 2, why: "r = e − v + 2 = 12 − 8 + 2 = 6." },
  { q: "A tree has 20 vertices. How many edges?", options: ["18", "19", "20", "21"], answer: 1, why: "A tree with n vertices has n − 1 edges." },
  { q: "Insert 15, 8, 22, 4, 11 into an empty BST. Where is 11?", options: ["Left child of 15", "Right child of 8", "Left child of 22", "Right child of 4"], answer: 1, why: "11 < 15 so go left to 8; 11 > 8 so go right." },
  { q: "What is the value of the postfix expression  5 3 + 2 * ?", options: ["11", "13", "16", "30"], answer: 2, why: "5 + 3 = 8, then 8 × 2 = 16." },
  { q: "Which search uses a queue and explores level by level?", options: ["Depth-first search", "Breadth-first search", "Backtracking", "Inorder traversal"], answer: 1, why: "BFS takes vertices out in first-in, first-out order." },
  { q: "Edge weights AB 3, BC 1, CD 4, AD 2, AC 5. What is the MST total?", options: ["6", "7", "8", "10"], answer: 0, why: "Take BC (1), AD (2), AB (3): total 6, all four vertices connected." },
];

export default function QuizSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Mini quiz">
        Ten questions. Write your answers first, then check.
      </PageHeader>
      <div className="rounded-2xl bg-[#130E20] border border-[#2A2140] p-3 sm:p-5">
        <p className="text-xs font-semibold text-[#B48CFF] tracking-wide mb-2">REFERENCE · CAMPUS MAP (for question 4)</p>
        <CampusMap />
      </div>
      <Quiz title="Trees quiz" questions={QUESTIONS} />
    </div>
  );
}
