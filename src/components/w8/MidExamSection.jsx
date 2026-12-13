import { Panel, SectionTitle } from "../shared/ui";

const MEMES = [
  ["(⌐■_■)", "Have fun with the exam", "mwehehhe. You got this. It's just a mid exam, not the final boss."],
  ["(◔_◔)", "Proof by exhaustion", "Me on exam day: try every answer until one looks right. (Not a valid proof method, but a valid survival method.)"],
  ["(¬‿¬)", "Me: “I'll use strong induction.”", "Problem: “Prove P(1).” Me: “…or weak induction.”"],
  ["(^_^;)", "Counterexample", "Claim: “Exams are fun.” Counterexample: my answer sheet."],
  ["(×_×)", "Modus Ponens gone wrong", "If I study, I pass. I passed. Therefore I studied. (Affirming the consequent: invalid, but I'll take it.)"],
  ["m(_ _)m", "Base case", "May your base case hold and your induction never loop forever."],
];

export default function MidExamSection() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">WEEK 8 - MID EXAM</p>
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-white">Mid Exam (⌐■_■)</h2>
        <p className="mt-2 text-[#9C93B3] max-w-3xl">Take a breath. You've done foundations, logic, and proofs. Now just have fun with it. mwehehhe.</p>
      </div>

      <Panel>
        <SectionTitle title="Exam-day survival memes" />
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
        <SectionTitle title="Good luck がんばって (｀・ω・´)ゞ" />
        <p className="mt-3 text-sm text-[#C9BFE3]">May your proofs terminate, your quantifiers be true, and your negations be exactly one layer deep. ∎</p>
      </Panel>
    </div>
  );
}
