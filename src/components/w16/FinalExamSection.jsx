import { Panel, SectionTitle } from "../shared/ui";
import { Quiz } from "../shared/Quiz";

const MEMES = [
  ["(≧▽≦)", "The final boss", "Discrete math, but now it's the Final Exam. You've seen the mid exam; this is the last quest."],
  ["(￣^￣)", "Proof by intimidation", "“This is trivial.” (Not a valid method. Do not actually write this.)"],
  ["(￣(工)￣)", "Recursion", "To pass the final: first pass the final. Base case: the mid exam. (See? It terminates.)"],
  ["(・ω・)", "Rubber duck proof", "Explain your proof to a duck. If the duck is confused, so is your grader."],
  ["(ﾉ◕ヮ◕)ﾉ", "Theorem (you)", "If you studied, then you pass. Converse: also try to pass. Corollary: celebrate after."],
  ["＼(^o^)／", "Q.E.D.", "Quod Erat Demonstrandum, and now, Erat Finished. Go get that grade."],
];

const FINAL_QUESTIONS = [
  { q: "To prove p → q directly, you assume ___ and show ___.", options: ["q, then p", "p, then q", "¬q, then ¬p", "¬p, then q"], answer: 1, why: "Direct proof: assume the hypothesis p, derive the conclusion q." },
  { q: "Modus Ponens: given p and p → q, what follows?", options: ["p", "¬q", "q", "p → q"], answer: 2, why: "If p holds and p implies q, then q holds." },
  { q: "The contrapositive of \"if n is odd then n² is odd\" is:", options: ["if n² is odd then n is odd", "if n is even then n² is even", "if n² is even then n is even", "if n² is odd then n is even"], answer: 2, why: "Flip and negate: ¬q → ¬p = if n² is even then n is even." },
  { q: "To prove √2 is irrational by contradiction, you assume:", options: ["√2 is irrational", "√2 is rational", "√2 is even", "√2 is negative"], answer: 1, why: "Assume the opposite of what you want to prove." },
  { q: "The basis step of an induction proof proves:", options: ["P(n) for all n", "P(k) → P(k+1)", "P(first value)", "P(k+1)"], answer: 2, why: "The basis proves P(b), the first value." },
  { q: "gcd(48, 18) =", options: ["4", "6", "9", "12"], answer: 1, why: "Shared primes: one 2 and one 3, so 2 × 3 = 6." },
  { q: "17 mod 5 =", options: ["2", "3", "5", "17"], answer: 0, why: "17 = 5 × 3 + 2, so the remainder is 2." },
  { q: "P(5, 3) =", options: ["10", "15", "60", "125"], answer: 2, why: "5 × 4 × 3 = 60 ordered arrangements." },
  { q: "C(5, 3) =", options: ["10", "20", "60", "120"], answer: 0, why: "5! / (3! × 2!) = 10 committees." },
  { q: "13 people: the pigeonhole principle guarantees:", options: ["all born in one month", "two share a birth month", "two share a birthday", "each in a different month"], answer: 1, why: "13 objects into 12 boxes → some box has ≥ 2." },
  { q: "P(rolling an even number on a fair die) =", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, why: "3 of 6 outcomes are even: 3/6 = 1/2." },
  { q: "In the spam example (20% spam, 60% of spam has \"free\", 5% of normal has \"free\"), P(spam | free) ≈", options: ["20%", "50%", "75%", "95%"], answer: 2, why: "120 spam out of 160 flagged = 0.75." },
  { q: "For a set A with 3 elements, |P(A)| =", options: ["6", "8", "9", "16"], answer: 1, why: "2³ = 8 subsets." },
  { q: "A function is injective when:", options: ["every output is used", "no two inputs share an output", "it always has an inverse", "the codomain is empty"], answer: 1, why: "One-to-one: f(a) = f(b) ⇒ a = b." },
  { q: "A tree with n vertices has how many edges?", options: ["n", "n + 1", "n − 1", "2n"], answer: 2, why: "Connected with no circuit: exactly n − 1 edges." },
];

export default function FinalExamSection() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">WEEK 16 - FINAL EXAM</p>
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-white">Final Exam (⌐■_■)</h2>
        <p className="mt-2 text-[#9C93B3] max-w-3xl">One last proof: that you know all of this. Have fun with it. mwehehhe.</p>
      </div>

      <Panel>
        <SectionTitle title="Final-exam tuts" />
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {MEMES.map(([face, title, body]) => (
            <div key={title} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4 flex gap-3">
              <span className="text-xl shrink-0 font-mono">{face}</span>
              <div>
                <p className="text-sm font-semibold text-[#E4D9FF]">{title}</p>
                <p className="mt-1 text-sm text-[#C9BFE3]">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="The final boss: 15 questions from proof to counting">
          One question from each cornerstone. Get them right to beat the boss.
        </SectionTitle>
        <Quiz title="Final exam" questions={FINAL_QUESTIONS} />
      </Panel>

      <Panel>
        <SectionTitle title="You've got this がんばって (๑•̀ㅂ•́)و" />
        <p className="mt-3 text-sm text-[#C9BFE3]">May the modus be with you. Stay calm, show your base case, and always cite your rules. ∎</p>
      </Panel>
    </div>
  );
}
