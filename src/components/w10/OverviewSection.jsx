import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

const RECAP = [
  ["Sets", "Sample spaces and events are sets. |A ∪ B| = |A| + |B| − |A ∩ B| is how we count overlaps."],
  ["Functions", "x mod n is a function. Pigeonhole is a statement about functions. Counting onto functions needs inclusion-exclusion."],
  ["Sums", "Σ notation builds binomial coefficients and the inclusion-exclusion formula."],
  ["Sequences", "Counting problems generate sequences aₙ, and recurrence relations describe them."],
];

const OBJECTIVES = [
  ["1 · Number Theory", "What structure do integers have?", ["Divisibility", "Primes", "GCD and LCM", "Modular arithmetic"]],
  ["2 · Counting", "How many outcomes are there?", ["Sum and product rules", "Pigeonhole principle", "Permutations", "Combinations"]],
];

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="Number theory and counting">
        The structure hiding inside the integers, and how to count outcomes.
      </PageHeader>

      <Panel>
        <SectionTitle title="Quick recap: where we left off">
          Earlier weeks gave us the language of sets and functions. Now we apply it to one specific set: the integers.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {RECAP.map(([t, d]) => (
            <div key={t} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-sm font-semibold text-[#B48CFF]">{t}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{d}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Roadmap" />
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {OBJECTIVES.map(([title, sub, items]) => (
            <div key={title} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{sub}</p>
              <ul className="mt-3 space-y-1">
                {items.map((i) => <li key={i} className="text-sm text-[#9C93B3]">• {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Why do we need to learn this?">
          Because we want to learn how to solve problems computationally.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          When you develop an application, you need to understand how many possible inputs exist, how many combinations your system can handle, how likely certain events are, and how to design algorithms that work efficiently. Discrete mathematics gives you the mathematical foundation to understand those problems. You might not use every formula every day, but the way you think when solving these problems will become part of how you approach software development and system design.
        </p>
      </Panel>

      <CheatKey
        title="Cheat key: number theory and counting"
        tagline=""
        rows={[
          { label: "DIVISIBILITY", value: "a | b ⟺ b = a·c for an integer c. Division algorithm: a = d·q + r, 0 ≤ r < d." },
          { label: "GCD / LCM", value: "gcd(a,b) · lcm(a,b) = a·b. Euclid: gcd(a,b) = gcd(b, a mod b)." },
          { label: "CONGRUENCE", value: "a ≡ b (mod n) ⟺ n | (a − b). Same remainder." },
          { label: "SUM / PRODUCT", value: "OR → add (n₁ + n₂). THEN → multiply (n₁ · n₂)." },
          { label: "PIGEONHOLE", value: "Some box has ≥ ⌈N / k⌉ objects. Proves a collision exists." },
          { label: "P(n,r) / C(n,r)", value: "n!/(n−r)! (order matters) and n!/(r!(n−r)!) (order does not)." },
        ]}
      />
    </div>
  );
}
