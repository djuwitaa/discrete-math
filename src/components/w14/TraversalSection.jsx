import { useEffect, useMemo, useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

const TREE = {
  a: ["b", "c"],
  b: ["a", "d", "e"],
  c: ["a", "f", "g"],
  d: ["b"],
  e: ["b", "h", "i"],
  f: ["c"],
  g: ["c"],
  h: ["e"],
  i: ["e"],
};

const TREE_NODES = [["a", 150, 20], ["b", 75, 70], ["c", 225, 70], ["d", 40, 120], ["e", 110, 120], ["f", 190, 120], ["g", 260, 120], ["h", 85, 170], ["i", 135, 170]];
const TREE_EDGES = [["a", "b"], ["a", "c"], ["b", "d"], ["b", "e"], ["e", "h"], ["e", "i"], ["c", "f"], ["c", "g"]];
const TREE_POS = Object.fromEntries(TREE_NODES.map(([l, x, y]) => [l, [x, y]]));

function Tree() {
  return (
    <svg viewBox="0 0 300 200" className="w-full max-w-sm h-auto">
      {TREE_EDGES.map(([u, v]) => {
        const [x1, y1] = TREE_POS[u];
        const [x2, y2] = TREE_POS[v];
        return <line key={u + v} x1={x1} y1={y1 + 14} x2={x2} y2={y2 - 14} stroke="#4B3A7A" strokeWidth="2" />;
      })}
      {TREE_NODES.map(([l, x, y]) => (
        <g key={l}>
          <circle cx={x} cy={y} r="15" fill="#1A1330" stroke="#B48CFF" />
          <text x={x} y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text>
        </g>
      ))}
    </svg>
  );
}

// BFS: discover neighbours level by level using a queue.
function buildBfsSteps(start = "a") {
  const steps = [];
  const visited = new Set([start]);
  const order = [start];
  const queue = [start];
  const traversed = [];
  steps.push({ current: null, order: [...order], frontier: [...queue], edge: null, traversed: [], note: `Start at ${start}. Queue = [${queue.join(", ")}].` });
  while (queue.length) {
    const u = queue.shift();
    const fresh = TREE[u].filter((v) => !visited.has(v));
    if (!fresh.length) {
      steps.push({ current: u, order: [...order], frontier: [...queue], edge: null, traversed: [...traversed], note: `Dequeue ${u}. It has no new neighbours.` });
      continue;
    }
    fresh.forEach((v, k) => {
      visited.add(v);
      order.push(v);
      queue.push(v);
      traversed.push([u, v]);
      steps.push({
        current: u,
        order: [...order],
        frontier: [...queue],
        edge: [u, v],
        traversed: [...traversed],
        note: k === 0
          ? `Dequeue ${u} and discover ${v}. Queue = [${queue.join(", ")}].`
          : `From ${u}, discover ${v}. Queue = [${queue.join(", ")}].`,
      });
    });
  }
  steps.push({ current: null, order: [...order], frontier: [], edge: null, traversed: [...traversed], note: `Queue empty. BFS visits ${order.join(" → ")}.` });
  return steps;
}

// DFS: go as deep as possible using a stack, then backtrack.
function buildDfsSteps(start = "a") {
  const steps = [];
  const visited = new Set();
  const order = [];
  const stack = [start];
  const parent = { [start]: null };
  const traversed = [];
  steps.push({ current: null, order: [], frontier: [...stack], edge: null, traversed: [], note: `Start at ${start}. Stack = [${start}].` });
  while (stack.length) {
    const u = stack.pop();
    if (visited.has(u)) continue;
    visited.add(u);
    order.push(u);
    const edge = parent[u] ? [parent[u], u] : null;
    if (edge) traversed.push(edge);
    const fresh = TREE[u].filter((v) => !visited.has(v));
    [...fresh].reverse().forEach((v) => {
      if (!parent[v]) parent[v] = u;
      stack.push(v);
    });
    steps.push({
      current: u,
      order: [...order],
      frontier: [...stack],
      edge,
      traversed: [...traversed],
      note: fresh.length
        ? `Pop ${u} and visit it. Push ${fresh.join(", ")} on the stack.`
        : `Pop ${u} and visit it. No new neighbours, so backtrack.`,
    });
  }
  steps.push({ current: null, order: [...order], frontier: [], edge: null, traversed: [...traversed], note: `Stack empty. DFS visits ${order.join(" → ")}.` });
  return steps;
}

function SearchPlayground() {
  const [algo, setAlgo] = useState("bfs");
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => (algo === "bfs" ? buildBfsSteps("a") : buildDfsSteps("a")), [algo]);
  const last = steps.length - 1;
  const step = steps[Math.min(idx, last)];
  const visited = new Set(step.order);
  const inFrontier = new Set(step.frontier);

  useEffect(() => {
    if (!playing || idx >= last) return undefined;
    const id = setTimeout(() => setIdx((v) => Math.min(v + 1, last)), 900);
    return () => clearTimeout(id);
  }, [playing, idx, last]);

  const choose = (next) => { setAlgo(next); setIdx(0); setPlaying(false); };
  const restart = () => { setPlaying(false); setIdx(0); };
  const frontierLabel = algo === "bfs" ? "Queue (front at left)" : "Stack (top at right)";
  const isActive = (u, v) => step.edge && ((step.edge[0] === u && step.edge[1] === v) || (step.edge[1] === u && step.edge[0] === v));
  const wasTraversed = (u, v) => step.traversed.some(([a, b]) => (a === u && b === v) || (a === v && b === u));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg border border-[#2A2140] overflow-hidden">
          {[["bfs", "BFS"], ["dfs", "DFS"]].map(([key, label]) => (
            <button key={key} onClick={() => choose(key)} className={`px-4 py-2 text-sm ${algo === key ? "bg-[#F4B942] text-[#130E20] font-semibold" : "text-[#9C93B3] hover:text-white"}`}>{label}</button>
          ))}
        </div>
        <button onClick={() => { if (idx >= last) { setIdx(0); setPlaying(true); } else { setPlaying((p) => !p); } }} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm">{playing && idx < last ? "Pause" : idx >= last ? "Replay" : "Play"}</button>
        <button onClick={() => { setPlaying(false); setIdx(Math.min(last, idx + 1)); }} disabled={idx >= last} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white disabled:opacity-40">Step</button>
        <button onClick={restart} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3]">step {idx} of {last}</span>
      </div>
      <div className="mt-3 grid md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 300 200" className="w-full h-auto">
          {TREE_EDGES.map(([u, v]) => {
            const [x1, y1] = TREE_POS[u];
            const [x2, y2] = TREE_POS[v];
            const active = isActive(u, v);
            const done = !active && wasTraversed(u, v);
            return (
              <line key={u + v} x1={x1} y1={y1 + 14} x2={x2} y2={y2 - 14} stroke={active ? "#F4B942" : done ? "#4ADE80" : "#4B3A7A"} strokeWidth={active ? 3.5 : done ? 3 : 2} style={{ transition: "stroke 250ms ease, stroke-width 250ms ease" }} />
            );
          })}
          {TREE_NODES.map(([l, x, y]) => {
            const here = step.current === l;
            const seen = visited.has(l);
            const waiting = inFrontier.has(l);
            return (
              <g key={l}>
                <circle cx={x} cy={y} r="15" fill={here ? "#3B2A10" : seen ? "#173626" : "#1A1330"} stroke={here || waiting ? "#F4B942" : seen ? "#4ADE80" : "#B48CFF"} strokeWidth={here ? 3 : 2} style={{ transition: "fill 250ms ease, stroke 250ms ease" }} />
                <text x={x} y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text>
              </g>
            );
          })}
        </svg>
        <div>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
              <p className="text-xs text-[#9C93B3]">Visit order</p>
              <p className="mt-1 font-mono text-[#F4B942] break-words">{step.order.length ? step.order.join(" → ") : "—"}</p>
            </div>
            <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
              <p className="text-xs text-[#9C93B3]">{frontierLabel}</p>
              <p className="mt-1 font-mono text-[#4ADE80] break-words">{step.frontier.length ? step.frontier.join(", ") : "empty"}</p>
            </div>
          </div>
          <p className="mt-2 text-sm text-[#C9BFE3]">{step.note}</p>
          <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-[#9C93B3]">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#173626] border border-[#4ADE80]" /> visited</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#1A1330] border border-[#F4B942]" /> waiting</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#F4B942]" /> current edge</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TraversalSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Tree traversal">
        Preorder, inorder, postorder, and expressions.
      </PageHeader>

      <Panel>
        <SectionTitle title="Where you meet BFS and DFS in real life">
          Same two walks, different jobs.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">BFS = level by level (queue)</p>
            <ul className="mt-1 space-y-1 text-[#C9BFE3] list-disc pl-4">
              <li>Maps: the route with the fewest roads / stops between two places.</li>
              <li>Social apps: friends-of-friends and degrees of separation.</li>
              <li>Web crawlers: explore a site one depth level at a time.</li>
            </ul>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">DFS = go deep, then backtrack (stack)</p>
            <ul className="mt-1 space-y-1 text-[#C9BFE3] list-disc pl-4">
              <li>Maze solving and backtracking puzzles such as Sudoku.</li>
              <li>File systems: walk into a folder, then back out.</li>
              <li>Compilers: explore a syntax tree before returning.</li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#9C93B3]">Rule of thumb: BFS finds the shortest number of steps; DFS is simpler and finds any path.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Universal address system">
          Root gets 0. Its children get 1, 2, 3, ... Children of vertex A get A.1, A.2, ... Dictionary order: 0 &lt; 1 &lt; 1.1 &lt; 1.2 &lt; 2 &lt; 3. Like chapter numbering. This order is the same as preorder.
        </SectionTitle>
      </Panel>

      <Panel>
        <SectionTitle title="Three ways to walk a tree">
          "Pre", "in", "post" tell you WHEN the root is visited. All three are recursive.
        </SectionTitle>
        <DataTable
          rows={[
            ["Traversal", "Order", "Useful to"],
            ["Preorder", "Root → Left → Right", "Copy a tree, print a table of contents"],
            ["Inorder", "Left → Root → Right", "Read a BST in sorted order"],
            ["Postorder", "Left → Right → Root", "Delete a tree, compute folder sizes"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Watch BFS and DFS walk the same tree">
          Press Play, or switch between BFS and DFS. Green = visited, gold ring = waiting in the queue or stack.
        </SectionTitle>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4"><SearchPlayground /></div>
      </Panel>

      <Panel>
        <SectionTitle title="Worked example">
          Tree: root a, with children b (children d, e) and c (children f, g); e has children h, i.
        </SectionTitle>
        <div className="mt-3"><Tree /></div>
        <div className="mt-3 space-y-2 font-mono text-base text-[#F4B942]">
          <p>Preorder: a → b → d → e → h → i → c → f → g</p>
          <p>Inorder: d → b → h → e → i → a → f → c → g</p>
          <p>Postorder: d → h → i → e → b → f → g → c → a</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Shortcut: walk around the tree anticlockwise. Preorder = write a vertex the FIRST time you pass it; inorder = a leaf the first time, an internal vertex the SECOND time; postorder = the LAST time.</p>
        <p className="mt-2 text-sm text-[#9C93B3]">Inorder on a BST lists the keys from smallest to largest.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Expression trees">
          Internal vertex = operation, leaf = number or variable.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942] space-y-1">
          <p>Prefix (preorder): + ^ + x y 2 / − x 4 3</p>
          <p>Infix (inorder): ((x+y)^2)+((x−4)/3)</p>
          <p>Postfix (postorder): x y + 2 ^ x 4 − 3 / +</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Prefix = Polish notation, postfix = reverse Polish. Neither needs parentheses; infix does.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Evaluate prefix and postfix by hand">
          Prefix: scan right to left. Postfix: scan left to right. On an operator, apply it to the two most recent operands.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 font-mono text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">Prefix: + − * 2 3 5 / ^ 2 3 4</p><p className="text-[#F4B942]">2^3=8 → 8/4=2 → 2*3=6 → 6−5=1 → 1+2=3</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">Postfix: 7 2 3 * − 4 ^ 9 3 / +</p><p className="text-[#F4B942]">2*3=6 → 7−6=1 → 1^4=1 → 9/3=3 → 1+3=4</p></div>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">A stack does the postfix job: push numbers; on an operator pop two, compute, push the result.</p>
      </Panel>
    </div>
  );
}
