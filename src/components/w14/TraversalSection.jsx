import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function Tree() {
  const nodes = [["a", 150, 20], ["b", 75, 70], ["c", 225, 70], ["d", 40, 120], ["e", 110, 120], ["f", 190, 120], ["g", 260, 120], ["h", 85, 170], ["i", 135, 170]];
  const edges = [["a", "b"], ["a", "c"], ["b", "d"], ["b", "e"], ["e", "h"], ["e", "i"], ["c", "f"], ["c", "g"]];
  const pos = Object.fromEntries(nodes.map(([l, x, y]) => [l, [x, y]]));
  return (
    <svg viewBox="0 0 300 200" className="w-full max-w-sm h-auto">
      {edges.map(([u, v]) => {
        const [x1, y1] = pos[u];
        const [x2, y2] = pos[v];
        return <line key={u + v} x1={x1} y1={y1 + 14} x2={x2} y2={y2 - 14} stroke="#4B3A7A" strokeWidth="2" />;
      })}
      {nodes.map(([l, x, y]) => (
        <g key={l}>
          <circle cx={x} cy={y} r="15" fill="#1A1330" stroke="#B48CFF" />
          <text x={x} y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text>
        </g>
      ))}
    </svg>
  );
}

export default function TraversalSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 14 - TREES" title="Tree traversal">
        Preorder, inorder, postorder, and expressions.
      </PageHeader>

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
