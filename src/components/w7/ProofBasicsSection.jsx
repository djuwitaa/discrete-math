import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

const METHODS = [
  ["01", "Proof Basics", "What counts as a proof?"],
  ["02", "Direct & Indirect", "Straight line, or go around?"],
  ["03", "Contraposition", "Prove ¬q → ¬p instead"],
  ["04", "Contradiction", "Assume the opposite and break it"],
  ["05", "Existence", "Does such an object exist?"],
  ["06", "Induction", "Dominoes: ∀n ≥ b"],
  ["07", "Strong Induction", "When P(k+1) needs older cases"],
  ["08", "Exhaustion", "Check every case in a finite list"],
  ["09", "Cases", "Split into pieces, prove each"],
];

const VOCAB = [
  ["Axiom", "Assumed true without proof", "“Every natural number has a successor.”"],
  ["Theorem", "Significant statement proven true", "“√2 is irrational.”"],
  ["Proposition", "Less important theorem", "“The sum of two even integers is even.”"],
  ["Lemma", "Helper theorem used for a bigger one", "“If a² is even then a is even” — used in the √2 proof."],
  ["Corollary", "Follows almost immediately from a theorem", "“There are infinitely many composite numbers.”"],
  ["Conjecture", "Believed true, not yet proven", "Goldbach: every even n ≥ 4 is a sum of two primes."],
];

export default function ProofBasicsSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Proof basics">
        Nine methods, one goal: move from what we know to what we want to prove, in a way that preserves truth.
      </PageHeader>

      <Panel>
        <SectionTitle title="The nine methods">Each tab in this week is one method. Here is the map.</SectionTitle>
        <div className="mt-4 grid sm:grid-cols-3 gap-3">
          {METHODS.map(([n, name, sub]) => (
            <div key={n} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
              <p className="font-mono text-xs text-[#B48CFF]">{n}</p>
              <p className="mt-1 text-sm font-semibold text-white">{name}</p>
              <p className="mt-1 text-xs text-[#9C93B3]">{sub}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What is a proof?">
          A <strong className="text-[#E4D9FF]">proof</strong> establishes the truth of a mathematical statement, starting from hypotheses,
          axioms, definitions and previously proven theorems, and moving by rules of inference.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-4">
            <p className="text-sm font-semibold text-[#4ADE80]">Formal proof</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">Every step cites a rule; a machine can check it.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#F4B942]/40 p-4">
            <p className="text-sm font-semibold text-[#F4B942]">Informal proof</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">Obvious steps are skipped; a human reader fills them in. This is what we write.</p>
          </div>
        </div>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {VOCAB.map(([name, def, ex]) => (
            <div key={name} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
              <p className="text-sm font-semibold text-[#B48CFF]">{name}</p>
              <p className="mt-1 text-sm text-[#E4D9FF]">{def}</p>
              <p className="mt-1 text-xs text-[#9C93B3]">{ex}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Relations to proof">
          A proof is a valid argument whose premises are known to be true. Every tool from earlier weeks reappears inside a proof.
        </SectionTitle>
        <DataTable
          rows={[
            ["Earlier topic", "Tool you already have", "Where it appears in a proof"],
            ["Arguments", "Valid = no row with true premises, false conclusion", "The overall goal: premises (axioms, definitions, proven theorems) ⊢ theorem"],
            ["Rules of inference", "Modus ponens, hypothetical syllogism", "Every step of a direct proof; the chain p → r → s → q"],
            ["Equivalences", "p → q ≡ ¬q → ¬p, De Morgan", "Proof by contraposition; negating the goal"],
            ["Rules of inference", "Disjunctive cases: (p∨r), (p→q), (r→q) ⊢ q", "Proof by cases"],
            ["Quantifiers", "Universal instantiation / generalization", "“Let n be an arbitrary integer…” in every ∀ proof"],
            ["Quantifiers", "Existential generalization, ¬∀x ≡ ∃x¬", "Existence proofs and counterexamples"],
          ]}
        />
      </Panel>
    </div>
  );
}
