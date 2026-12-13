import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey, ProofExample } from "../shared/Proof";

export default function DirectProofSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="PROOF METHODS" title="Direct proof">
        To prove p → q: assume p is true, then show q must be true.
      </PageHeader>

      <Panel>
        <SectionTitle title="Assume the hypothesis, chain to the conclusion" />
        <ol className="mt-4 space-y-3">
          {[
            ["Assume the hypothesis", "Start from p. It is your starting point, not something to prove."],
            ["Chain implications", "Use definitions, algebra and known facts to build a sequence of valid steps."],
            ["Conclude", "Once q appears, you have shown p → q. End with ∎ (QED)."],
          ].map(([a, b], i) => (
            <li key={a} className="flex gap-3">
              <span className="font-mono text-lg text-[#B48CFF] w-6 shrink-0">{i + 1}</span>
              <p className="text-sm text-[#C9BFE3]"><strong className="text-[#E4D9FF]">{a}</strong> — {b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-[#9C93B3]">
          QED = Quod Erat Demonstrandum: “which was to be demonstrated”. Every arrow in the chain is modus ponens or hypothetical syllogism (rules of inference).
        </p>
      </Panel>

      <CheatKey
        title="Cheat key: direct proof"
        tagline="Assume p → unpack definitions → algebra → land on q"
        rows={[
          { label: "USE IT WHEN", value: "The claim is p → q and p unpacks into a formula (even, odd, divides, square)." },
          { label: "START WITH", value: "“Let n be an arbitrary … Assume p.”" },
          { label: "THE CORE MOVE", value: "Replace words by definitions. Do algebra until the form of q appears." },
          { label: "FINISH WITH", value: "“Therefore q. ∎” Say which definition you matched." },
          { label: "WATCH OUT", value: "Never start from q (circular). Name every integer you introduce (k, e, f)." },
          { label: "IF YOU GET STUCK", value: "Switch to contraposition: the conclusion’s negation may give you more." },
        ]}
      />

      <ProofExample
        tag="DIRECT PROOF · EXAMPLE 1"
        claim="If n is an odd integer, then n² is odd."
        proof={[
          { text: "Assume n is odd. By definition n = 2k + 1 for some integer k." },
          { text: "Square:", formula: "n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1" },
          { text: "Since 2k² + 2k is an integer, n² has the form 2m + 1. Therefore n² is odd." },
        ]}
        strategy={["Hypothesis p: n is odd, so unpack it.", "Square the expression and regroup.", "Goal q: n² has the form 2m + 1."]}
      />

      <ProofExample
        tag="DIRECT PROOF · EXAMPLE 2"
        claim="If m and n are perfect squares, then mn is a perfect square."
        proof={[
          { text: "Assume m and n are perfect squares. Then m = s² and n = t² for integers s and t." },
          { text: "Multiply:", formula: "mn = s² · t² = (s · t)²" },
          { text: "Since s and t are integers, st is an integer. Therefore mn is a perfect square." },
        ]}
        strategy={["Unpack both hypotheses with the definition.", "Multiply and use commutativity and associativity.", "Goal: mn = (some integer)²."]}
      />

      <ProofExample
        tag="DIRECT PROOF · EXAMPLE 3"
        claim="If a divides b and b divides c, then a divides c."
        proof={[
          { text: "Assume a | b and b | c. Then b = a·e and c = b·f for integers e and f." },
          { text: "Substitute:", formula: "c = b·f = (a·e)·f = a·(e·f)" },
          { text: "Since e·f is an integer, a | c. Therefore divisibility is transitive." },
        ]}
        strategy={["Unpack “divides” for both hypotheses.", "Substitute one equation into the other.", "Goal: c = a · (integer)."]}
      />
    </div>
  );
}
