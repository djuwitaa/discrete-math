import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";
import SetOpsLab from "./SetOpsLab";

function PracticeCard({ tag, given, asked, solution, note }) {
  return (
    <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
      <p className="text-xs font-mono text-[#B48CFF]">{tag}</p>
      <div className="mt-2 grid sm:grid-cols-2 gap-3">
        <div className="rounded-lg bg-[#130E20] border border-[#7C3AED]/40 p-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#B48CFF]">GIVEN</p>
          <div className="mt-1 space-y-1 text-sm text-[#E4D9FF]">{given.map((line, i) => <p key={i}>{line}</p>)}</div>
        </div>
        <div className="rounded-lg bg-[#130E20] border border-[#F4B942]/40 p-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#F4B942]">ASKED</p>
          <div className="mt-1 space-y-1 text-sm text-[#E4D9FF]">{asked.map((line, i) => <p key={i}>{line}</p>)}</div>
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-[#130E20] border border-[#4ADE80]/30 p-3">
        <p className="text-[11px] font-semibold tracking-wide text-[#4ADE80]">SOLUTION</p>
        <div className="mt-1 space-y-1 font-mono text-sm text-[#F4B942] whitespace-pre-wrap break-words">{solution.map((line, i) => <p key={i}>{line}</p>)}</div>
      </div>
      {note && <p className="mt-2 text-xs text-[#9C93B3]">{note}</p>}
    </div>
  );
}


export default function SetOperationsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 9 - SETS, FUNCTIONS, SUMS AND SEQUENCES" title="Set operations">
        Build new sets from old ones with union, intersection, difference and complement.
      </PageHeader>

      <Panel>
        <SectionTitle title="Union">
          The union A ∪ B is the set of elements that are in A, in B, or in both.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">A ∪ B = {"{x ∣ x ∈ A ∨ x ∈ B}"}</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Examples: {"{1, 3, 5} ∪ {1, 2, 3} = {1, 2, 3, 5}"}. Union corresponds to OR (∨).</p>
      </Panel>

      <Panel>
        <SectionTitle title="Intersection and disjoint sets">
          The intersection A ∩ B is the set of elements in both A and B.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">A ∩ B = {"{x ∣ x ∈ A ∧ x ∈ B}"}</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Examples: {"{1, 3, 5} ∩ {1, 2, 3} = {1, 3}"}. Intersection corresponds to AND (∧).</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Disjoint: A ∩ B = ∅. Two sets are disjoint if they have no common elements.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Difference">
          The difference A − B is the set of elements in A that are not in B.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">A − B = {"{x ∣ x ∈ A ∧ x ∉ B}"} (sometimes A∖B)</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Examples: {"{1, 3, 5} − {1, 2, 3} = {5}"}. {"{1, 2, 3} − {1, 3, 5} = {2}"}: order matters, difference is not commutative.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Complement">
          The complement of A, written Aᶜ, is U − A: everything in U that is not in A.
        </SectionTitle>
        <p className="mt-2 font-mono text-base sm:text-lg text-[#F4B942]">Aᶜ = {"{x ∈ U ∣ x ∉ A}"}</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Always name U. Then A − B = A ∩ Bᶜ. Example: U = ℤ⁺, A = {"{n ∣ n > 10}"}, so Aᶜ = {"{1, 2, ..., 10}"}.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Interactive Venn lab: one step at a time">
          Walk Practice Q1 and the Q2 identity proof with the same eight students. Purple = A only, green = B only, gold = overlap, blue = outside A. Use Back, Next, Play, or click any step chip.
        </SectionTitle>
        <div className="mt-3"><SetOpsLab /></div>
      </Panel>

      <Panel>
        <SectionTitle title="The four basic operations" />
        <DataTable
          rows={[
            ["Operation", "Element x belongs when", "Logic twin"],
            ["Union A ∪ B", "x ∈ A or x ∈ B (or both)", "∨ OR"],
            ["Intersection A ∩ B", "x ∈ A and x ∈ B", "∧ AND"],
            ["Difference A − B", "x ∈ A and x ∉ B", "∧ with ¬"],
            ["Complement Aᶜ", "x ∈ U and x ∉ A", "¬ NOT"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Set identities">
          Twin of logic: ∪ ↔ ∨, ∩ ↔ ∧, complement ↔ ¬, U ↔ T, ∅ ↔ F. Both are special cases of Boolean algebra.
        </SectionTitle>
        <DataTable
          rows={[
            ["Identity", "Name"],
            ["A ∩ U = A", "Identity laws"],
            ["A ∪ ∅ = A", "Identity laws"],
            ["A ∪ U = U", "Domination laws"],
            ["A ∩ ∅ = ∅", "Domination laws"],
            ["A ∪ A = A", "Idempotent laws"],
            ["A ∩ A = A", "Idempotent laws"],
            ["(Aᶜ)ᶜ = A", "Complementation law"],
            ["A ∪ B = B ∪ A", "Commutative laws"],
            ["A ∩ B = B ∩ A", "Commutative laws"],
            ["A ∪ (B ∪ C) = (A ∪ B) ∪ C", "Associative laws"],
            ["A ∩ (B ∩ C) = (A ∩ B) ∩ C", "Associative laws"],
            ["A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)", "Distributive laws"],
            ["A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)", "Distributive laws"],
            ["(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ", "De Morgan's laws"],
            ["(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ", "De Morgan's laws"],
            ["A ∪ (A ∩ B) = A", "Absorption laws"],
            ["A ∩ (A ∪ B) = A", "Absorption laws"],
            ["A ∪ Aᶜ = U", "Complement laws"],
            ["A ∩ Aᶜ = ∅", "Complement laws"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Symmetric difference and De Morgan" />
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">Symmetric difference</p>
            <p className="mt-1 font-mono text-[#F4B942]">A ⊕ B = (A − B) ∪ (B − A)</p>
            <p className="mt-1 text-[#C9BFE3]">Exactly one: XOR for sets.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">De Morgan</p>
            <p className="mt-1 font-mono text-[#F4B942]">(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ</p>
            <p className="mt-1 text-[#C9BFE3]">Swap ∪ ↔ ∩.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: U = {"{1, …, 6}"}, A = {"{1,2,3}"}, B = {"{2,4,6}"}. Aᶜ = {"{4,5,6}"}, Bᶜ = {"{1,3,5}"}, so (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ = {"{5}"}.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Three ways to prove a set identity" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">1. Subset method</p><p className="mt-1 text-[#C9BFE3]">Show each side is a subset of the other. Take an arbitrary element from one side and use the definitions.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">2. Membership table</p><p className="mt-1 text-[#C9BFE3]">List every membership combination (1 = in, 0 = out). The columns for both sides must match. 2ⁿ rows for n sets.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">3. Apply identities</p><p className="mt-1 text-[#C9BFE3]">Transform one side step by step into the other, naming each law. Efficient when you recognize the laws.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Venn diagrams help you see an identity with two or three sets, but they are an informal argument. Formalise with one of the three methods above.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Practice">Both questions are worked below in Given / Asked / Solution form. The Venn lab above replays the same reasoning visually.</SectionTitle>
        <div className="mt-4 space-y-5">
          <PracticeCard
            tag="Q1 · SET OPERATIONS AND INCLUSION–EXCLUSION"
            given={[
              "Universal set: U = {1, 2, 3, 4, 5, 6, 7, 8}.",
              "A = {1, 2, 3, 4} and B = {3, 4, 5, 6}.",
            ]}
            asked={[
              "(a) Find A ∪ B, A ∩ B, A − B, B − A.",
              "(b) Find Aᶜ inside U.",
              "(c) Verify |A ∪ B| with inclusion–exclusion.",
            ]}
            solution={[
              "A ∪ B = {1, 2, 3, 4, 5, 6}",
              "A ∩ B = {3, 4}",
              "A − B = {1, 2}",
              "B − A = {5, 6}",
              "Aᶜ = U − A = {5, 6, 7, 8}",
              "|A| + |B| − |A ∩ B| = 4 + 4 − 2 = 6 = |A ∪ B| ✓",
            ]}
            note="Press Q1 · Numbers in the lab and step through A ∪ B, A ∩ B, A − B, B − A, and Aᶜ to watch the same students light up."
          />

          <PracticeCard
            tag="Q2 · IDENTITY PROOF WITH NAMED LAWS"
            given={["A and B are arbitrary sets inside a universe U."]}
            asked={["Prove (A − B) ∪ (A ∩ B) = A using named identities, not a Venn diagram."]}
            solution={[
              "A − B = A ∩ Bᶜ                                  (difference law)",
              "(A ∩ Bᶜ) ∪ (A ∩ B)",
              "= A ∩ (Bᶜ ∪ B)                                   (distributive law)",
              "= A ∩ (B ∪ Bᶜ)                                   (commutative law)",
              "= A ∩ U                                          (complement law)",
              "= A                                              (identity law) ∎",
            ]}
            note="Meaning: split A into the part outside B and the part inside B, and you recover A. Press Q2 · Proof in the lab to see each law shade the diagram."
          />
        </div>
      </Panel>
    </div>
  );
}


