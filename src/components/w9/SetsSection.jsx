import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";
import SetsQuizLab from "./SetsQuizLab";

const ROADMAP = [
  ["Direct proof", "To show A ⊆ B: take any x ∈ A, then show x ∈ B", "Sets", "collections of distinct objects"],
  ["Contrapositive", "To show f is injective: show a ≠ b ⇒ f(a) ≠ f(b)", "Functions", "sets of pairs, one output per input"],
  ["Contradiction", "To show √2 is not in ℚ, or that ℝ cannot be listed", "Sequences & Sums", "functions on ℕ, then added up"],
  ["Counterexample", "One bad pair disproves “R is symmetric”", "Relations", "any set of pairs"],
  ["Induction", "Closed forms such as Σ i = n(n+1)/2 over a sequence", "Properties", "what structure a relation has"],
];

const NUMBER_SETS = [
  ["ℕ", "natural numbers", "{0, 1, 2, 3, ...}"],
  ["ℤ", "integers", "{..., −2, −1, 0, 1, 2, ...}"],
  ["ℤ⁺", "positive integers", "{1, 2, 3, ...}"],
  ["ℚ", "rational numbers", "{p/q ∣ p ∈ ℤ, q ∈ ℤ, q ≠ 0}"],
  ["ℝ", "real numbers", "every point on the number line"],
  ["ℝ⁺", "positive real numbers", "{x ∈ ℝ ∣ x > 0}"],
  ["ℂ", "complex numbers", "{a + bi ∣ a, b ∈ ℝ}"],
];

export default function SetsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="From proofs to structures">
        Every proof technique you learned has a job today.
      </PageHeader>

      <Panel>
        <SectionTitle title="Start here: what a set is and why it is the base of everything">
          A set is the simplest mathematical object, but functions, relations, sums and probability are all built from it.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">DEFINITION</p><p className="mt-1 text-sm text-[#C9BFE3]">A set is an unordered collection of distinct objects. A function is a set of ordered pairs with one output per input. A relation is any set of ordered pairs. A sum is a function on the integers.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">WHY IT MATTERS</p><p className="mt-1 text-sm text-[#C9BFE3]">"Which items belong together?" is a set question. "Which item maps to which?" is a function question. "Which pairs are connected?" is a relation question. Clear definitions let you prove things instead of guessing.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">THE GOAL</p><p className="mt-1 text-sm text-[#C9BFE3]">Use set notation, combine sets with union, intersection, difference and complement, count with inclusion–exclusion, and recognise functions, sequences and summations as sets of pairs.</p></div>
          <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4"><p className="text-xs font-mono font-semibold text-[#F4B942]">WHERE IT IS USED</p><p className="mt-1 text-sm text-[#C9BFE3]">Database queries, access-control lists, tagging and search filters, type systems, probability sample spaces, and every data structure that stores a collection.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What you will learn in this topic">Big idea: it is all sets, often sets of pairs.</SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ROADMAP.map(([method, job, topic, desc]) => (
            <div key={topic} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-xs font-semibold tracking-wide text-[#B48CFF]">{method.toUpperCase()}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{job}</p>
              <div className="mt-3 border-t border-[#211934] pt-2">
                <p className="text-sm font-semibold text-white">{topic}</p>
                <p className="text-xs text-[#9C93B3]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What is a set?">
          A set is an unordered collection of distinct objects, called elements or members of the set. A set is said to contain its elements.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Unordered</p><p className="mt-1 text-[#C9BFE3]">{"{1, 2, 3}"} and {"{3, 1, 2}"} are the same set</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Distinct</p><p className="mt-1 text-[#C9BFE3]">Listing an element twice adds nothing</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Objects</p><p className="mt-1 text-[#C9BFE3]">Numbers, letters, students, even other sets</p></div>
        </div>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942] space-y-1">
          <p>a ∈ A  means a is an element of set A</p>
          <p>a ∉ A  means a is not an element of set A</p>
        </div>
        <p className="mt-3 text-xs text-[#9C93B3]">Convention: sets use uppercase letters (A, B, S), elements use lowercase letters (a, b, x). Braces list the members: {"{a, b, c, d}"}.</p>
      </Panel>

      <Panel>
        <SectionTitle title="When are two sets equal?">
          Two sets are equal if and only if they have the same elements: <span className="font-mono text-[#F4B942]">A = B ⟺ ∀x (x ∈ A ↔ x ∈ B)</span>.
        </SectionTitle>
        <div className="mt-4 flex flex-wrap gap-2 font-mono text-sm">
          {["{1, 3, 5}", "{3, 5, 1}", "{1, 3, 3, 3, 5, 5, 5, 5}"].map((s) => (
            <span key={s} className="px-3 py-1.5 rounded-lg bg-[#0F0A1A] border border-[#211934] text-[#E4D9FF]">{s}</span>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">All three are the same set. Order does not matter and repetition does not matter: membership is a yes or no question.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Empty set and singleton set" />
        <ul className="mt-3 space-y-2 text-sm text-[#C9BFE3] list-disc pl-5">
          <li>Empty set <span className="font-mono text-[#F4B942]">∅</span> (also written {"{ }"}) has no elements: |∅| = 0.</li>
          <li>Singleton set: any set with one element. {"{∅}"} is a singleton, so |{"{∅}"}| = 1.</li>
          <li>{"{∅}"} has one more element than ∅.</li>
          <li>∅ turns up often. The set of positive integers greater than their squares is ∅, because n² ≥ n for every positive integer n.</li>
        </ul>
        <p className="mt-3 text-xs text-[#9C93B3]">Folder analogy: ∅ is an empty folder. {"{∅}"} is a folder with exactly one item in it, and that item is the empty folder.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Describing a set: the roster method">
          The roster method lists the members between braces. An ellipsis is only safe when everyone infers the same pattern.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3 font-mono text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">Vowels</p><p className="mt-1 text-[#E4D9FF]">V = {"{a, e, i, o, u}"}</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">Odd positive integers below 10</p><p className="mt-1 text-[#E4D9FF]">O = {"{1, 3, 5, 7, 9}"}</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">Unrelated objects are allowed</p><p className="mt-1 text-[#E4D9FF]">{"{a, 2, Fred, New Jersey}"}</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">Ellipsis when the pattern is obvious</p><p className="mt-1 text-[#E4D9FF]">{"{1, 2, 3, ..., 99}"}</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          What does {"{1, 2, 4, ...}"} continue with? 8 (powers of 2) or 7 (differences grow by 1)? The notation cannot tell you. When the pattern is not obvious, switch to set-builder notation.
        </p>
      </Panel>

      <Panel>
        <SectionTitle title="Describing a set: set-builder notation">
          <span className="font-mono text-[#F4B942]">{"{x ∣ x has property P}"}</span> is read "the set of all x such that x has property P".
        </SectionTitle>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm font-mono text-[#F4B942] space-y-1">
          <p>O = {"{1, 3, 5, 7, 9}"}</p>
          <p>O = {"{x ∣ x is an odd positive integer less than 10}"}</p>
          <p>O = {"{x ∈ ℤ⁺ ∣ x is odd and x < 10}"}</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">The last form names the universe (ℤ⁺), so there is no doubt about which x are allowed.</p>
        <div className="mt-4">
          <DataTable
            rows={[
              ["", "Roster method", "Set-builder notation"],
              ["Best for", "Small finite sets", "Large or infinite sets"],
              ["Weakness", "Ellipsis can be ambiguous", "Needs a precise property P"],
              ["Example", "{a, e, i, o, u}", "{x ∈ ℝ ∣ x = p/q, p, q ∈ ℤ⁺}"],
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Example: the set of all positive rational numbers cannot be listed, so we write <span className="font-mono text-[#F4B942]">ℚ⁺ = {"{x ∈ ℝ ∣ x = p/q, for some positive integers p and q}"}</span>.
        </p>
      </Panel>

      <Panel>
        <SectionTitle title="Number sets you will meet everywhere">
          <span className="font-mono text-[#F4B942]">ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ</span>. Each set sits inside the next.
        </SectionTitle>
        <div className="mt-4 grid lg:grid-cols-2 gap-4">
          <DataTable
            rows={[
              ["Number", "ℕ", "ℤ", "ℚ", "ℝ"],
              ["7", "✓", "✓", "✓", "✓"],
              ["−4", "✗", "✓", "✓", "✓"],
              ["2/3", "✗", "✗", "✓", "✓"],
              ["√2", "✗", "✗", "✗", "✓"],
              ["π", "✗", "✗", "✗", "✓"],
            ]}
          />
          <DataTable
            rows={[
              ["Symbol", "Name", "Members"],
              ...NUMBER_SETS,
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Watch out: some mathematicians start ℕ at 1, others at 0. Always check the convention in any other source.
        </p>
      </Panel>

      <Panel>
        <SectionTitle title="Venn diagrams">
          The universal set U is a rectangle. It holds every object under consideration and changes with the problem. Each set is a circle inside U, and points mark individual elements.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Introduced by John Venn in 1881. Good for two or three sets. With four or more, the picture stops helping and you need a table or a proof.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Subsets">
          A is a subset of B if and only if every element of A is also an element of B: <span className="font-mono text-[#F4B942]">A ⊆ B ⟺ ∀x (x ∈ A → x ∈ B)</span>.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3">
            <p className="text-sm font-semibold text-[#4ADE80]">To show A ⊆ B</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Take an arbitrary x in A. Show that x is also in B.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F87171]/40 p-3">
            <p className="text-sm font-semibold text-[#F87171]">To show A ⊈ B</p>
            <p className="mt-1 text-sm text-[#C9BFE3]">Find one x in A with x ∉ B. That x is a counterexample to the claim.</p>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 text-sm text-[#C9BFE3] space-y-1">
          <p>Proper subset: <span className="font-mono text-[#F4B942]">A ⊂ B</span> means A ⊆ B and A ≠ B. B has at least one element A lacks.</p>
          <p>Double inclusion: <span className="font-mono text-[#F4B942]">A = B ⟺ A ⊆ B and B ⊆ A</span>. This is the standard method to prove two differently written sets are the same.</p>
          <p>∅ ⊆ A for every set A. "Every element of ∅ is in A" is vacuously true: there is no element to fail.</p>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="The size of a set" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-mono text-lg text-[#F4B942]">5</p><p className="text-[#9C93B3]">|A| for A = odd positive integers below 10</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-mono text-lg text-[#F4B942]">26</p><p className="text-[#9C93B3]">|S| for S = letters of the English alphabet</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-mono text-lg text-[#F4B942]">0</p><p className="text-[#9C93B3]">|∅|, because the empty set has no elements</p></div>
        </div>
        <ul className="mt-3 text-sm text-[#C9BFE3] list-disc pl-5 space-y-1">
          <li>If S has exactly n distinct elements, S is finite and its cardinality is |S| = n. A set that is not finite is infinite.</li>
          <li>|{"{∅}"}| = 1, |{"{1, 1, 1}"}| = 1 (duplicates collapse), |{"{1, {1}}"}| = 2 (the second element is a set).</li>
          <li>The set {"{ℕ, ℤ, ℚ, ℝ}"} has exactly four elements, and each element is itself a set. So |{"{ℕ, ℤ, ℚ, ℝ}"}| = 4, even though every member is infinite.</li>
        </ul>
      </Panel>

      <Panel>
        <SectionTitle title="Power sets">
          The power set of S, written P(S), is the set of all subsets of S.
        </SectionTitle>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-sm text-[#F4B942] break-words">
          P({"{0, 1, 2}"}) = {"{∅, {0}, {1}, {2}, {0,1}, {0,2}, {1,2}, {0,1,2}}"}
        </div>
        <ul className="mt-3 text-sm text-[#C9BFE3] list-disc pl-5 space-y-1">
          <li>It includes ∅ and the set itself.</li>
          <li>P(∅) = {"{∅}"}, and P({"{"}{"∅"}{"}"}) = {"{∅, {∅}}"}.</li>
          <li>If |S| = n then |P(S)| = 2ⁿ.</li>
        </ul>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Why 2ⁿ: for each element, ask in or out? That is one yes/no choice. The choices are independent, so the total is 2 × 2 × ... × 2 = 2ⁿ. Each choice sequence is a bit string, and each bit string names exactly one subset.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-2"><p className="text-[#F4B942]">1,024</p><p className="text-[#9C93B3]">n = 10</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-2"><p className="text-[#F4B942]">1,048,576</p><p className="text-[#9C93B3]">n = 20</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-2"><p className="text-[#F4B942]">1,073,741,824</p><p className="text-[#9C93B3]">n = 30</p></div>
        </div>
        <p className="mt-2 text-xs text-[#9C93B3]">Every extra element doubles the work of any algorithm that tests all subsets.</p>
      </Panel>

      <CheatKey
        title="Cheat key: sets"
        tagline=""
        rows={[
          { label: "NOTATION", value: "a ∈ A / a ∉ A (element), A ⊆ B / A ⊂ B (subset / proper), {x ∈ U | P(x)} (set-builder), |A| (cardinality), ∅ / U (empty / universal)." },
          { label: "OPERATIONS", value: "A ∪ B (OR), A ∩ B (AND), A − B (in A not B), Aᶜ = U − A (complement), A ⊕ B (exactly one)." },
          { label: "LAWS", value: "De Morgan: (A∪B)ᶜ = Aᶜ ∩ Bᶜ and (A∩B)ᶜ = Aᶜ ∪ Bᶜ. ∪ and ∩ swap." },
          { label: "COUNTING", value: "|P(A)| = 2^|A|, |A × B| = |A|·|B|, |A∪B| = |A|+|B|−|A∩B| (inclusion-exclusion)." },
          { label: "TRAPS", value: "{∅} ≠ ∅ (one has 1 element, the other 0). A − B ≠ B − A. (a,b) ≠ (b,a)." },
        ]}
      />

      <Panel>
        <SectionTitle title="Sets quiz">
          Three questions, each in Given → Asked → Solution form. Use Play, Back, Next, Reset, or click any step chip. Q1 and Q3 shade a Venn diagram; Q2 builds the power set and the Cartesian product side by side.
        </SectionTitle>
        <div className="mt-3"><SetsQuizLab /></div>
      </Panel>
    </div>
  );
}



