import { Panel, SectionTitle } from "../shared/ui";

const MEMES = [
  ["(≧▽≦)", "The final boss", "Discrete math, but now it's the Final Exam. You've seen the mid exam; this is the last quest."],
  ["(￣^￣)", "Proof by intimidation", "“This is trivial.” (Not a valid method. Do not actually write this.)"],
  ["(￣(工)￣)", "Recursion", "To pass the final: first pass the final. Base case: the mid exam. (See? It terminates.)"],
  ["(・ω・)", "Rubber duck proof", "Explain your proof to a duck. If the duck is confused, so is your grader."],
  ["(ﾉ◕ヮ◕)ﾉ", "Theorem (you)", "If you studied, then you pass. Converse: also try to pass. Corollary: celebrate after."],
  ["＼(^o^)／", "Q.E.D.", "Quod Erat Demonstrandum, and now, Erat Finished. Go get that grade."],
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
        <SectionTitle title="Final-exam memes" />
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
        <SectionTitle title="You've got this がんばって (๑•̀ㅂ•́)و" />
        <p className="mt-3 text-sm text-[#C9BFE3]">May the modus be with you. Stay calm, show your base case, and always cite your rules. ∎</p>
      </Panel>
    </div>
  );
}
