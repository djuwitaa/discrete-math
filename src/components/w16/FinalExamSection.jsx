import { Panel, SectionTitle } from "../shared/ui";
import { Quiz } from "../shared/Quiz";

const MEMES = [
  ["(¬‿¬)", "Week 6 · Inference", "Modus Ponens: p, p → q, so q. Do not affirm the consequent."],
  ["(⌐■_■)", "Week 7 · Proofs", "Given p → q, assume p. Now derive q. Direct proof: just follow the arrows."],
  ["(・ω・)", "Week 9 · Sets", "A ∪ B is OR, A ∩ B is AND. Know which is which before you count."],
  ["(◔_◔)", "Week 10 · Number theory", "gcd, lcm, mod: the integer toolkit you take everywhere."],
  ["(￣^￣)", "Week 10 · Counting", "P or C? Does order matter? That is the whole game."],
  ["m(_ _)m", "Week 11 · Bayes", "P(cause | evidence), not P(evidence | cause). Reverse it."],
  ["(≧▽≦)", "Week 13 · Graphs", "Euler walks every edge; Hamilton visits every vertex."],
  ["(￣(工)￣)", "Week 14 · Trees", "Connected, no circuit, n − 1 edges. That is a tree."],
];

const FINAL_QUESTIONS = [
  { q: "Given that 3n + 2 is even, you want to prove n is even. Which technique starts by assuming n is odd?", options: ["Direct proof", "Proof by contraposition", "Proof by cases", "Exhaustion"], answer: 1, why: "Contraposition proves ¬q → ¬p: assume n is odd and show 3n + 2 is odd." },
  { q: "Suppose p is true and p → q is true. What may you validly conclude?", options: ["¬p", "p → q", "q", "¬q"], answer: 2, why: "Modus Ponens: from p and p → q, conclude q." },
  { q: "Given the implication \"if n is odd then n² is odd\", what is its contrapositive?", options: ["if n is even then n² is even", "if n² is odd then n is odd", "if n² is even then n is even", "if n² is even then n is odd"], answer: 2, why: "Flip and negate both sides: ¬(n² odd) → ¬(n odd), i.e. n² even → n even." },
  { q: "Suppose you assume √2 = a/b in lowest terms and derive that a and b are both even. What proof technique is this?", options: ["Direct proof", "Contraposition", "Contradiction", "Induction"], answer: 2, why: "You assumed the opposite and reached a contradiction with \"lowest terms\"." },
  { q: "In an induction proof you have shown P(1) and that P(k) → P(k + 1) for every k ≥ 1. What may you conclude?", options: ["P(1) only", "P(k) for some k", "P(n) for all n ≥ 1", "P(k + 1) for one k"], answer: 2, why: "Basis plus inductive step proves P(n) for every n ≥ 1." },
  { q: "Given 48 = 2⁴ · 3 and 18 = 2 · 3², what is gcd(48, 18)?", options: ["4", "6", "9", "12"], answer: 1, why: "Take the lowest power of each shared prime: 2¹ · 3¹ = 6." },
  { q: "A 12-hour clock shows 14:00. What time does it actually read?", options: ["1:00", "2:00", "12:00", "14:00"], answer: 1, why: "14 mod 12 = 2, so the clock reads 2:00." },
  { q: "Suppose 5 runners race and medals go to 1st, 2nd, and 3rd. How many different podiums are possible?", options: ["10", "20", "60", "125"], answer: 2, why: "Order matters: P(5, 3) = 5 × 4 × 3 = 60." },
  { q: "Given 5 people, how many 3-person committees can be formed (order of selection irrelevant)?", options: ["10", "20", "60", "120"], answer: 0, why: "Order does not matter: C(5, 3) = 5!/(3!·2!) = 10." },
  { q: "Suppose 13 people are in a room. What can the pigeonhole principle guarantee?", options: ["all were born in one month", "two share a birth month", "two share a birthday", "each in a different month"], answer: 1, why: "13 objects into 12 boxes → some box has at least 2." },
  { q: "A fair die is rolled once. Given the sample space S = {1, …, 6}, what is P(even)?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, why: "|E| = 3 (2, 4, 6) out of |S| = 6, so 3/6 = 1/2." },
  { q: "Given 20% of email is spam, 60% of spam contains \"free\", and 5% of normal email contains \"free\", what is P(spam | free)?", options: ["20%", "50%", "75%", "95%"], answer: 2, why: "P(spam|free) = (0.6·0.2)/(0.6·0.2 + 0.05·0.8) = 0.12/0.16 = 0.75." },
  { q: "Given a set A with 3 elements, how many subsets does A have?", options: ["6", "8", "9", "16"], answer: 1, why: "Each element is in or out: 2³ = 8 subsets." },
  { q: "Suppose f: ℤ → ℤ is defined by f(x) = 2x. Is f injective, and why?", options: ["No: two inputs share an output", "Yes: 2a = 2b ⇒ a = b", "No: it misses odd numbers", "Yes: every output is hit"], answer: 1, why: "If 2a = 2b then a = b, so no two inputs share an output (it is injective)." },
  { q: "Given a connected graph with 6 vertices and no circuits, how many edges does it have?", options: ["5", "6", "7", "12"], answer: 0, why: "A tree has exactly n − 1 = 5 edges." },
];

export default function FinalExamSection() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">WEEK 15 - FINAL EXAM</p>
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
