import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

const FUNDAMENTALS = [
  ["DEFINITION", "Number theory studies the integers and the structure created by divisibility. Counting studies how many objects a carefully described collection has, without listing them one by one."],
  ["WHY IT MATTERS", "Programs constantly deal with whole numbers: array sizes, hash codes, loop counters, IDs, encrypted messages. You need to know what divides what, what remains after division, and how many cases exist."],
  ["THE GOAL", "By the end of this topic you can test divisibility, find gcd and lcm, compute with congruences, and choose between the sum rule, product rule, pigeonhole, permutations and combinations."],
  ["WHERE IT IS USED", "Cryptography (RSA), checksums and error detection, hash tables, scheduling, password rules, load balancing, and estimating how many test cases a system needs."],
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
        <SectionTitle title="Start here: what this topic is really about">
          Before the formulas, fix the two objects of study: the integers and the size of a collection.
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {FUNDAMENTALS.map(([t, d]) => (
            <div key={t} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
              <p className="text-xs font-mono font-semibold text-[#F4B942]">{t}</p>
              <p className="mt-1 text-sm text-[#C9BFE3]">{d}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="What you will learn in this topic" />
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
          Because software is built out of whole numbers and finite choices.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          When you develop an application, you need to know how many possible inputs exist, how many combinations the system can handle, and how to design algorithms that finish in time. Number theory answers the integer questions: is this value divisible, what is the remainder, how do we split a key into coprime parts? Counting answers the size questions: how many passwords, schedules, test cases, or subsets are there? You will not use every formula every day, but the habit of reducing a messy requirement to a finite calculation stays with you.
        </p>
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Security</p><p className="mt-1 text-[#C9BFE3]">RSA and hashing depend on divisibility, gcd, and modular inverses.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Data structures</p><p className="mt-1 text-[#C9BFE3]">Hash tables use mod to turn a key into an index. Collisions are a pigeonhole fact.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Planning</p><p className="mt-1 text-[#C9BFE3]">Counting tells you whether a brute-force plan is feasible or needs a smarter algorithm.</p></div>
        </div>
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
