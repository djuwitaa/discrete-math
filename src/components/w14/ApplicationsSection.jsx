import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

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
        <p className="mt-2 font-mono text-sm text-[#F4B942]">look for 65: 65 &gt; 50 → right, 65 &lt; 70 → left, 65 &gt; 60 → right → insert.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">A balanced BST with n keys needs at most ⌈log₂(n + 1)⌉ comparisons. 1,000,000 keys: about 20 comparisons. A badly unbalanced one can need n.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Decision trees: find the fake coin">
          A decision tree is a rooted tree where each internal vertex is a decision and each outcome has its own subtree.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Weigh 123 vs 456: three outcomes (left lighter, right lighter, equal). Three outcomes per weighing and 8 possible answers, so height ≥ ⌈log₃ 8⌉ = 2. Two weighings are enough.</p>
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
