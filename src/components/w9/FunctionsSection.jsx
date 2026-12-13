import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

function ArrowDiagram() {
  const domain = [["1", 30], ["2", 65], ["3", 100]];
  const codomain = [["a", 30], ["b", 65], ["c", 100], ["d", 135]];
  const arrows = [[30, 30], [65, 100], [100, 100]];
  return (
    <svg viewBox="0 0 260 150" className="w-full max-w-sm h-auto">
      <defs>
        <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#F4B942" /></marker>
      </defs>
      {domain.map(([label, y]) => (
        <g key={label}><circle cx="40" cy={y} r="16" fill="#1A1330" stroke="#B48CFF" /><text x="40" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="14">{label}</text></g>
      ))}
      {codomain.map(([label, y]) => (
        <g key={label}><circle cx="200" cy={y} r="16" fill={label === "b" || label === "d" ? "#0F0A1A" : "#1A1330"} stroke="#4ADE80" strokeDasharray={label === "b" || label === "d" ? "4" : undefined} /><text x="200" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="14">{label}</text></g>
      ))}
      {arrows.map(([y1, y2], i) => <line key={i} x1="56" y1={y1} x2="184" y2={y2} stroke="#F4B942" strokeWidth="2" markerEnd="url(#arr)" />)}
      <text x="120" y="14" textAnchor="middle" fill="#B48CFF" fontSize="12">domain A = {"{1, 2, 3}"}</text>
      <text x="120" y="146" textAnchor="middle" fill="#4ADE80" fontSize="12">codomain B; range = {"{a, c}"} (b, d unused)</text>
    </svg>
  );
}

function ArrowComposition() {
  const A = [["1", 30], ["2", 70], ["3", 110]];
  const B = [["a", 30], ["b", 70], ["c", 110]];
  const C = [["x", 30], ["y", 70], ["z", 110]];
  const gArrows = [[30, 70], [70, 30], [110, 110]]; // g: 1→b, 2→a, 3→c
  const fArrows = [[30, 30], [70, 70], [110, 110]]; // f: a→x, b→y, c→z
  return (
    <svg viewBox="0 0 300 140" className="w-full max-w-sm h-auto">
      <defs>
        <marker id="garr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#B48CFF" /></marker>
        <marker id="farr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#4ADE80" /></marker>
      </defs>
      {A.map(([l, y]) => <g key={"A" + l}><circle cx="45" cy={y} r="15" fill="#1A1330" stroke="#B48CFF" /><text x="45" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text></g>)}
      {B.map(([l, y]) => <g key={"B" + l}><circle cx="150" cy={y} r="15" fill="#1A1330" stroke="#9C93B3" /><text x="150" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text></g>)}
      {C.map(([l, y]) => <g key={"C" + l}><circle cx="255" cy={y} r="15" fill="#1A1330" stroke="#4ADE80" /><text x="255" y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="13">{l}</text></g>)}
      {gArrows.map(([y1, y2], i) => <line key={"g" + i} x1="60" y1={y1} x2="135" y2={y2} stroke="#B48CFF" strokeWidth="2" markerEnd="url(#garr)" />)}
      {fArrows.map(([y1, y2], i) => <line key={"f" + i} x1="165" y1={y1} x2="240" y2={y2} stroke="#4ADE80" strokeWidth="2" markerEnd="url(#farr)" />)}
      <circle cx="45" cy="30" r="18" fill="none" stroke="#F4B942" strokeWidth="2" />
      <circle cx="150" cy="70" r="18" fill="none" stroke="#F4B942" strokeWidth="2" />
      <circle cx="255" cy="70" r="18" fill="none" stroke="#F4B942" strokeWidth="2" />
      <text x="150" y="128" textAnchor="middle" fill="#9C93B3" fontSize="11">(f ∘ g)(1) = f(g(1)) = f(b) = y — apply g first, then f</text>
    </svg>
  );
}

export default function FunctionsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="Functions">
        A function is a set of pairs with exactly one output per input.
      </PageHeader>

      <Panel>
        <SectionTitle title="What is a function?">
          <span className="font-mono text-[#F4B942]">f : A → B</span> gives EACH element of A EXACTLY ONE element of B.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3"><p className="font-semibold text-[#4ADE80]">Valid function</p><p className="mt-1 text-[#C9BFE3]">Each input has one arrow.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3"><p className="font-semibold text-[#F87171]">One input, two outputs</p><p className="mt-1 text-[#C9BFE3]">Not a function: an input has two arrows.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3"><p className="font-semibold text-[#F87171]">An input left out</p><p className="mt-1 text-[#C9BFE3]">Not a function: an input has no arrow.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Think of it as a machine: same input, same output, every time. Two inputs MAY share an output, but one input can never have two.</p>
      </Panel>

      <Panel>
        <SectionTitle title="A function is a set of pairs">
          A function f ⊆ A × B has exactly one chosen cell in every column. A relation R ⊆ A × B may have none, one, or many.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 font-mono text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3"><p className="text-xs text-[#4ADE80]">FUNCTION</p><p className="mt-1 text-[#E4D9FF]">f = {"{(1,a), (2,c), (3,c)}"}</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3"><p className="text-xs text-[#F87171]">RELATION</p><p className="mt-1 text-[#E4D9FF]">R = {"{(1,a), (1,c), (2,c)}"}</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Every function is a relation, but most relations are not functions. R breaks both rules: column 1 has two cells and column 3 has none.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Domain, codomain and range" />
        <ul className="mt-3 text-sm text-[#C9BFE3] list-disc pl-5 space-y-2">
          <li><strong className="text-[#E4D9FF]">Domain A:</strong> all allowed inputs. Every element must be used.</li>
          <li><strong className="text-[#E4D9FF]">Codomain B:</strong> the declared target. Not every element must be hit.</li>
          <li><strong className="text-[#E4D9FF]">Range f(A):</strong> outputs actually produced. Range ⊆ codomain.</li>
        </ul>
        <div className="mt-3"><ArrowDiagram /></div>
        <p className="mt-3 text-sm text-[#C9BFE3]">If f(a) = b, then b is the image of a and a is a preimage of b.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Example: f(x) = x² on ℤ. Domain = codomain = ℤ, but range = {"{0, 1, 4, 9, …}"}.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Injective (one-to-one)">
          <span className="font-mono text-[#F4B942]">f(x₁) = f(x₂) ⇒ x₁ = x₂</span>. No two inputs share an output.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3"><p className="font-semibold text-[#4ADE80]">Injective</p><p className="mt-1 text-[#C9BFE3]">f(x) = 2x on ℤ: if 2a = 2b then a = b.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3"><p className="font-semibold text-[#F87171]">Not injective</p><p className="mt-1 text-[#C9BFE3]">f(x) = x² on ℤ: f(2) = 4 and f(−2) = 4. One counterexample is enough.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">To prove injective: assume f(a) = f(b), derive a = b. Equivalently (contrapositive): a ≠ b ⇒ f(a) ≠ f(b).</p>
      </Panel>

      <Panel>
        <SectionTitle title="Surjective (onto)">
          <span className="font-mono text-[#F4B942]">∀b ∈ B ∃a ∈ A: f(a) = b</span>. Every target is hit, so range = codomain.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3"><p className="font-semibold text-[#4ADE80]">Surjective</p><p className="mt-1 text-[#C9BFE3]">f(x) = x − 1 on ℤ: given y, take x = y + 1, then f(x) = y.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3"><p className="font-semibold text-[#F87171]">Not surjective</p><p className="mt-1 text-[#C9BFE3]">x² on ℤ → ℤ: nothing maps to −1, so negatives are missed.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">To prove surjective: take any y in B, construct x with f(x) = y.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Bijective: a perfect pairing">
          bijective = injective AND surjective.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Injective: no collisions. Surjective: no misses. Therefore |A| = |B| for finite sets.</p>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm text-[#C9BFE3]">
          <p className="font-semibold text-[#B48CFF]">WORKED PROOF: f(x) = x + 1 on ℤ</p>
          <p className="mt-1">Injective: a + 1 = b + 1 ⇒ a = b. Surjective: given y, take x = y − 1. So f is a bijection.</p>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Inverse functions">
          If f : A → B is a bijection, its inverse f⁻¹ : B → A sends each b to the unique a with f(a) = b.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">f⁻¹(b) = a exactly when f(a) = b. The inverse reverses every arrow. It exists only if f is bijective: without injective, f⁻¹ cannot choose; without surjective, f⁻¹ has no value for unused outputs.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Example: f(x) = x + 1 on ℤ is a bijection. Let y = x + 1, solve x = y − 1, so f⁻¹(y) = y − 1.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Warning: f⁻¹ is not 1/f. The reciprocal 1/f(x) is a different function.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Composition of functions">
          For g : A → B and f : B → C, the composition is <span className="font-mono text-[#F4B942]">(f ∘ g)(a) = f(g(a))</span>. Apply g first, then f. Read right to left.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: f(x) = 2x + 3 and g(x) = 3x + 2 on ℤ.</p>
        <p className="mt-1 font-mono text-sm text-[#F4B942]">(f ∘ g)(x) = f(3x + 2) = 2(3x + 2) + 3 = 6x + 7</p>
        <p className="mt-1 font-mono text-sm text-[#F4B942]">(g ∘ f)(x) = g(2x + 3) = 3(2x + 3) + 2 = 6x + 11</p>
        <div className="mt-3"><ArrowComposition /></div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Composition is not commutative: f ∘ g ≠ g ∘ f. Inverses cancel: f⁻¹ ∘ f = ιA and f ∘ f⁻¹ = ιB.</p>
      </Panel>

      <CheatKey
        title="Cheat key: functions"
        tagline=""
        rows={[
          { label: "DEFINITIONS", value: "f : A → B (each a gets one f(a)). Domain (inputs), Codomain (declared target), Range = f(A) (outputs hit, ⊆ codomain)." },
          { label: "INJECTIVE", value: "f(x) = f(y) ⇒ x = y (no collisions). Prove: assume f(a) = f(b), derive a = b." },
          { label: "SURJECTIVE", value: "∀b ∃a: f(a) = b (no misses). Prove: take any y, construct x with f(x) = y." },
          { label: "BIJECTIVE", value: "injective AND surjective. f⁻¹ exists iff bijective. |A| = |B|." },
          { label: "TRAPS", value: "Composition not commutative: f∘g ≠ g∘f. (g∘f)(x) = g(f(x)), apply the right function first. Codomain matters: x² onto ℝ≥0 but not ℝ." },
        ]}
      />

      <Panel>
        <SectionTitle title="Practice" />
        <div className="mt-4 space-y-5">
          <div>
            <p className="text-sm text-white">Q1: Let A = {"{1,2,3}"}, B = {"{a,b,c,d}"} and f = {"{(1,a), (2,c), (3,c)}"}. Is f a function A → B? Give its domain, codomain and range. Is f injective? Surjective?</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">Yes, every input has one output. Domain {"{1,2,3}"}, codomain {"{a,b,c,d}"}, range {"{a,c}"}. Not injective (f(2) = f(3)). Not surjective (b and d missed).</p>
          </div>
          <div>
            <p className="text-sm text-white">Q2: Classify f(x) = 3x − 2 as a map ℤ → ℤ and as a map ℝ → ℝ.</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">ℤ → ℤ: injective, since 3a − 2 = 3b − 2 ⇒ a = b. Not surjective: 3x − 2 = 0 needs x = 2/3, not an integer. ℝ → ℝ: x = (y + 2)/3 always exists, so bijective.</p>
          </div>
        </div>
      </Panel>
    </div>
  );
}


