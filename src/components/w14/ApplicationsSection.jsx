import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function BSTDemo() {
  const KEYS = [50, 30, 70, 20, 40, 60, 80];
  const [count, setCount] = useState(0);
  const insert = (node, key) => {
    if (!node) return { key, left: null, right: null };
    if (key < node.key) node.left = insert(node.left, key);
    else node.right = insert(node.right, key);
    return node;
  };
  let root = null;
  KEYS.slice(0, count).forEach((k) => { root = insert(root, k); });
  const nodes = [];
  const edges = [];
  let slot = 0;
  const walk = (node, depth) => {
    if (!node) return;
    walk(node.left, depth + 1);
    node.x = slot * 55 + 35; node.y = depth * 55 + 25; slot++;
    nodes.push(node);
    walk(node.right, depth + 1);
  };
  const drawEdges = (node) => {
    if (!node) return;
    if (node.left) edges.push([node, node.left]);
    if (node.right) edges.push([node, node.right]);
    drawEdges(node.left);
    drawEdges(node.right);
  };
  if (root) { walk(root, 0); drawEdges(root); }
  const width = Math.max(slot * 55 + 40, 140);
  const height = 4 * 55 + 40;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setCount(Math.min(KEYS.length, count + 1))} disabled={count >= KEYS.length} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">Insert {KEYS[count] ?? "done"}</button>
        <button onClick={() => setCount(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3]">inserted {count} of {KEYS.length}</span>
      </div>
      {root ? (
        <svg viewBox={`0 0 ${width} ${height}`} className="mt-3 w-full h-auto">
          {edges.map(([a, b], i) => <line key={i} x1={a.x} y1={a.y + 14} x2={b.x} y2={b.y - 14} stroke="#4B3A7A" strokeWidth="2" />)}
          {nodes.map((nd, i) => (
            <g key={i}>
              <circle cx={nd.x} cy={nd.y} r="15" fill={i === 0 ? "#3B2A10" : "#1A1330"} stroke={i === 0 ? "#F4B942" : "#B48CFF"} strokeWidth="2" />
              <text x={nd.x} y={nd.y + 4} textAnchor="middle" fill="#E4D9FF" fontSize="11" fontFamily="Consolas, monospace">{nd.key}</text>
            </g>
          ))}
        </svg>
      ) : <p className="mt-3 text-sm text-[#9C93B3]">Click "Insert" to build the tree. Smaller goes left, bigger goes right.</p>}
    </div>
  );
}

function DecisionTree() {
  const leaves = [
    ["1", 55], ["3", 90], ["2", 125],
    ["7", 185], ["8", 210],
    ["4", 305], ["6", 330], ["5", 360],
  ];
  return (
    <svg viewBox="0 0 420 210" className="w-full max-w-md h-auto">
      <text x="210" y="20" textAnchor="middle" fill="#F4B942" fontSize="14" fontFamily="Consolas, monospace">123 : 456</text>
      <line x1="205" y1="28" x2="88" y2="66" stroke="#4B3A7A" strokeWidth="2" />
      <line x1="210" y1="28" x2="210" y2="66" stroke="#4B3A7A" strokeWidth="2" />
      <line x1="215" y1="28" x2="332" y2="66" stroke="#4B3A7A" strokeWidth="2" />
      <text x="58" y="48" fill="#B48CFF" fontSize="11">left lighter</text>
      <text x="212" y="48" fill="#B48CFF" fontSize="11">equal</text>
      <text x="300" y="48" fill="#B48CFF" fontSize="11">right lighter</text>
      <text x="90" y="82" textAnchor="middle" fill="#F4B942" fontSize="13" fontFamily="Consolas, monospace">1 : 2</text>
      <text x="210" y="82" textAnchor="middle" fill="#F4B942" fontSize="13" fontFamily="Consolas, monospace">7 : 8</text>
      <text x="330" y="82" textAnchor="middle" fill="#F4B942" fontSize="13" fontFamily="Consolas, monospace">4 : 5</text>
      {[[90, 55, 125], [210, 185, 210], [330, 305, 360]].map(([cx, l1, l3], i) => (
        <g key={i}>
          <line x1={cx - 3} y1="90" x2={l1} y2="128" stroke="#4B3A7A" strokeWidth="2" />
          <line x1={cx} y1="90" x2={cx} y2="128" stroke="#4B3A7A" strokeWidth="2" />
          <line x1={cx + 3} y1="90" x2={l3} y2="128" stroke="#4B3A7A" strokeWidth="2" />
        </g>
      ))}
      {leaves.map(([v, x]) => (
        <g key={v}>
          <circle cx={x} cy="142" r="14" fill="#173626" stroke="#4ADE80" strokeWidth="2" />
          <text x={x} y={146} textAnchor="middle" fill="#E4D9FF" fontSize="11" fontFamily="Consolas, monospace">{v}</text>
        </g>
      ))}
      <text x="210" y="185" textAnchor="middle" fill="#9C93B3" fontSize="11">Leaves = the fake coin. Height ≥ ⌈log₃ 8⌉ = 2 weighings.</text>
    </svg>
  );
}

export default function ApplicationsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Search, decisions, codes, games">
        Applications of trees.
      </PageHeader>

      <Panel>
        <SectionTitle title="Binary search trees (BST)">
          Each vertex has a key; it is larger than all keys in its left subtree and smaller than all in its right subtree. Smaller goes left, bigger goes right.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Build from 50, 30, 70, 20, 40, 60, 80: 50 is root, 30 &lt; 50 goes left, 70 &gt; 50 goes right, and so on.</p>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4"><BSTDemo /></div>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">look for 65: 65 &gt; 50 → right, 65 &lt; 70 → left, 65 &gt; 60 → right → insert.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">A balanced BST with n keys needs at most ⌈log₂(n + 1)⌉ comparisons. 1,000,000 keys: about 20 comparisons. A badly unbalanced one can need n.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Decision trees: find the fake coin">
          A decision tree is a rooted tree where each internal vertex is a decision and each outcome has its own subtree.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Weigh 123 vs 456: three outcomes (left lighter, right lighter, equal). Three outcomes per weighing and 8 possible answers, so height ≥ ⌈log₃ 8⌉ = 2. Two weighings are enough.</p>
        <div className="mt-3"><DecisionTree /></div>
      </Panel>

      <Panel>
        <SectionTitle title="How fast can sorting ever be?">
          3 items have 3! = 6 orders, so we need at least 6 leaves; a binary tree of height 2 has only 4, so height ≥ ⌈log₂ 6⌉ = 3.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Comparison sorting needs at least ⌈log₂ n!⌉ comparisons, which is Ω(n log n). Merge sort reaches that order.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Prefix codes: short codes for common letters">
          A prefix code is one in which no character's bit string is the first part of another's. Read left to right and you always know where one letter ends.
        </SectionTitle>
        <p className="mt-3 font-mono text-sm text-[#F4B942]">e=0, a=10, t=110, n=1110, s=1111. Decode 11111011100: 1111→s, 10→a, 1110→n, 0→e = "sane".</p>
        <p className="mt-2 text-sm text-[#9C93B3]">Bad code e=0, a=1, t=01: "0101" is ambiguous.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Huffman coding: the greedy recipe">
          Start with a forest of single vertices. Repeatedly merge the two smallest weights under a new root. Read a code by collecting 0s and 1s from the root down.
        </SectionTitle>
        <DataTable
          rows={[
            ["Symbol", "Frequency", "Code", "Bits"],
            ["F", "0.35", "00", "2"],
            ["E", "0.20", "10", "2"],
            ["D", "0.15", "010", "3"],
            ["C", "0.12", "011", "3"],
            ["B", "0.10", "110", "3"],
            ["A", "0.08", "111", "3"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">Average ≈ 2.45 bits per symbol. Fixed length needs 3, so about 18% fewer bits. Huffman created this in 1951 for an MIT term paper; it is used inside JPEG images.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Game trees and the minmax strategy">
          Vertices = positions, edges = legal moves, leaf value = payoff. Even level: maximum of children. Odd level: minimum.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: min picks 3, 2, 0; max then picks max(3, 2, 0) = 3. Do not chase the 9: your opponent will never let you have it. Nim with piles 2, 2, 1 has game value +1: the first player can force a win.</p>
      </Panel>
    </div>
  );
}
