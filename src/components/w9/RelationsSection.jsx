import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

export default function RelationsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="Relations">
        A relation is any set of pairs. Cartesian products build the pairs, relations choose some of them.
      </PageHeader>

      <Panel>
        <SectionTitle title="Ordered pairs and the Cartesian product">
          The ordered n-tuple (a₁, a₂, ..., aₙ) has a₁ first, a₂ second, and so on. Two n-tuples are equal iff every corresponding entry is equal.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">The Cartesian product of A and B is the set of all ordered pairs with first entry from A and second from B:</p>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">A × B = {"{(a, b) ∣ a ∈ A ∧ b ∈ B}"}</p>
        <div className="mt-4">
          <DataTable
            rows={[
              ["", "Set", "Tuple"],
              ["Order matters?", "No: {1, 2} = {2, 1}", "Yes: (1, 2) ≠ (2, 1)"],
              ["Repeats matter?", "No: {1, 1} = {1}", "Yes: (1, 1) ≠ (1)"],
              ["Notation", "braces { }", "parentheses ( )"],
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Example: A = all students, B = all courses. A × B holds every possible enrollment (student, course). A subset of A × B is one actual enrollment list. Named after René Descartes.
        </p>
      </Panel>

      <Panel>
        <SectionTitle title="Cartesian product: order matters">
          A = {"{1, 2}"}, B = {"{a, b, c}"}.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 font-mono text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">A × B (6 pairs)</p><p className="mt-1 text-[#E4D9FF] break-words">{"(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)"}</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3]">B × A (6 pairs)</p><p className="mt-1 text-[#E4D9FF] break-words">{"(a,1), (a,2), (b,1), (b,2), (c,1), (c,2)"}</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">A × B ≠ B × A: (1, a) is in A × B, but (a, 1) is not. Counting rule: |A × B| = |A|·|B| = 2·3 = 6.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Products of more than two sets">
          <span className="font-mono text-[#F4B942]">A₁ × A₂ × ⋯ × Aₙ = {"{(a₁, a₂, ..., aₙ) ∣ aᵢ ∈ Aᵢ for i = 1, 2, ..., n}"}</span>
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: A = {"{0, 1}"}, B = {"{1, 2}"}, C = {"{0, 1, 2}"}. A × B × C has 2·2·3 = 12 triples.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Powers: A² = A × A, A³ = A × A × A. For A = {"{1, 2}"}: A² = {"{(1,1), (1,2), (2,1), (2,2)}"}, and A³ has 2³ = 8 triples.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">(A × B) × C is not the same set as A × B × C: the first has elements like ((a, b), c), the second has flat triples (a, b, c).</p>
      </Panel>

      <Panel>
        <SectionTitle title="From products to relations">
          A relation from A to B is a subset R of A × B. A relation from A to itself is a relation on A.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Why it matters: a database table is a relation, a set of tuples, a subset of a Cartesian product of attribute domains. SQL operations such as SELECT, JOIN and UNION act on these sets of tuples.
        </p>
        <p className="mt-2 text-sm text-[#C9BFE3]">
          Example: R = {"{(a,0), (a,1), (a,3), (b,1), (b,2), (c,0), (c,3)}"} is a relation from {"{a, b, c}"} to {"{0, 1, 2, 3}"}.
        </p>
        <p className="mt-2 text-sm text-[#C9BFE3]">The ≤ relation on {"{0, 1, 2, 3}"} has 10 pairs: (0,0), (0,1), (0,2), (0,3), (1,1), (1,2), (1,3), (2,2), (2,3), (3,3).</p>
      </Panel>
    </div>
  );
}
