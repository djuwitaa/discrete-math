import { useState } from "react";
import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function SpamGrid() {
  const [step, setStep] = useState(0);
  const cells = Array.from({ length: 100 }, (_, i) => {
    const spam = i < 20;
    const hasFree = spam ? i < 12 : i >= 20 && i < 24;
    return { spam, hasFree };
  });
  const flagFree = step >= 1;
  const keepOnly = step >= 2;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setStep(Math.min(2, step + 1))} disabled={step >= 2} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">
          {step === 0 ? "Find emails with \"free\"" : "Keep only flagged emails"}
        </button>
        <button onClick={() => setStep(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3] self-center">step {step} of 2</span>
      </div>
      <div className="mt-3 mx-auto grid max-w-[420px] grid-cols-10 gap-0.5 sm:gap-1">
        {cells.map((c, i) => {
          const flagged = c.hasFree && flagFree;
          const faded = keepOnly && !flagged;
          let cls = c.spam ? "bg-[#7C3AED]" : "bg-[#2A2140]";
          if (flagged) cls = "bg-[#F4B942]";
          if (faded) cls = "bg-[#0F0A1A] opacity-30";
          return <div key={i} className={`aspect-square rounded-sm ${cls}`} />;
        })}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3 font-mono text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#7C3AED]" /> spam</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#2A2140]" /> normal</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#F4B942]" /> contains "free"</span>
      </div>
      {step >= 2 && (
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Flagged: 120 spam + 40 normal = 160 emails. P(spam | free) = 120 / 160 = <span className="font-mono text-[#F4B942]">0.75</span>. Belief rose from 20% to 75%.
        </p>
      )}
    </div>
  );
}

export default function BayesSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING" title="Bayes' theorem">
        Reverse the conditional.
      </PageHeader>

      <Panel>
        <SectionTitle title="Reverse the conditional">
          P(Wet Ground | Rain) is not the same as P(Rain | Wet Ground).
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">If the ground is wet, it is not certain that it rained: a sprinkler or a leaky pipe could also wet it. P(wet ground | rain) is high, but P(rain | wet ground) is lower.</p>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Rain → wet ground</p><p className="mt-1 font-mono text-[#F4B942]">P(wet | rain) is HIGH</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Wet ground → rain?</p><p className="mt-1 font-mono text-[#F4B942]">P(rain | wet) is LOWER</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Same trap in a test: P(positive | sick) is not P(sick | positive). Bayes converts one into the other.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Deriving Bayes in three steps">
          <span className="font-mono text-[#F4B942]">P(A | B) = P(B | A) · P(A) / P(B)</span>
        </SectionTitle>
        <ol className="mt-3 space-y-1 font-mono text-sm text-[#C9BFE3] list-decimal pl-5">
          <li>Write "A and B" using A first: P(A ∩ B) = P(B | A) · P(A).</li>
          <li>Write "A and B" using B first: P(A ∩ B) = P(A | B) · P(B).</li>
          <li>Both are the same, so set equal and divide by P(B).</li>
        </ol>
        <p className="mt-2 text-sm text-[#9C93B3]">Nothing new was added. Bayes is just the product rule written two ways.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Prior, likelihood, evidence, posterior" />
        <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          {[
            ["Prior P(A)", "What we believed BEFORE evidence. e.g. P(spam) = 0.2"],
            ["Likelihood P(B | A)", "How likely the evidence is IF A is true. e.g. P(free | spam) = 0.6"],
            ["Evidence P(B)", "How common the evidence is overall. e.g. P(free) = 0.16"],
            ["Posterior P(A | B)", "Updated belief AFTER evidence. e.g. P(spam | free) = ?"],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">{t}</p><p className="mt-1 text-[#C9BFE3]">{d}</p></div>
          ))}
        </div>
        <p className="mt-3 font-mono text-sm text-[#F4B942]">Posterior = Likelihood × Prior / Evidence</p>
      </Panel>

      <Panel>
        <SectionTitle title="Example: is this email spam?">
          We know: 20% of emails are spam, 60% of spam contains "free", 5% of normal email contains "free". An email contains "free". What is P(spam | free)?
        </SectionTitle>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4">
          <p className="text-sm font-semibold text-[#B48CFF]">Count 1,000 emails, then confirm with the formula</p>
          <div className="mt-3"><SpamGrid /></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="The four-step Bayes recipe" />
        <ol className="mt-3 space-y-2 text-sm text-[#C9BFE3] list-decimal pl-5">
          <li><strong className="text-[#E4D9FF]">Name the events.</strong> A = what you want to know, B = the evidence. A = spam, B = has "free".</li>
          <li><strong className="text-[#E4D9FF]">Write the givens.</strong> Prior P(A), likelihood P(B | A), and P(B | not A). Here 0.2, 0.6, 0.05.</li>
          <li><strong className="text-[#E4D9FF]">Find P(B).</strong> Total probability: P(B) = 0.6·0.2 + 0.05·0.8 = 0.16.</li>
          <li><strong className="text-[#E4D9FF]">Plug in and check.</strong> P(A | B) = 0.6 · 0.2 / 0.16 = 0.75. Is it in [0, 1]?</li>
        </ol>
      </Panel>

      <Panel>
        <SectionTitle title="Base-rate effect: same sensor, different prior">
          A sensor catches 90% of defective items but also flags 5% of good items.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Defects are RARE (1%)</p><p className="mt-1 text-[#C9BFE3]">100 defective, 9,900 good. Flagged: 90 + 495 = 585. P(defect | flagged) = 90/585 = 15%.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Defects are COMMON (20%)</p><p className="mt-1 text-[#C9BFE3]">2,000 defective, 8,000 good. Flagged: 1,800 + 400 = 2,200. P(defect | flagged) = 82%.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">A flag is evidence, not proof. How much it means depends on how common defects were to begin with.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Naive Bayes: two words">
          The email contains BOTH "free" and "win". P(spam) = 0.2, P(free | spam) = 0.6, P(win | spam) = 0.5, P(free | normal) = 0.05, P(win | normal) = 0.02.
        </SectionTitle>
        <p className="mt-3 font-mono text-sm text-[#F4B942]">
          spam score: 0.2 × 0.6 × 0.5 = 0.06
          <br />normal score: 0.8 × 0.05 × 0.02 = 0.0008
          <br />P(spam) = 0.06 / (0.06 + 0.0008) ≈ 0.987
        </p>
        <p className="mt-2 text-sm text-[#C9BFE3]">98.7% spam. Naive Bayes filters were among the first practical machine learning systems.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Why is Bayes' theorem important?" />
        <ul className="mt-3 space-y-2 text-sm text-[#C9BFE3] list-disc pl-5">
          <li><strong className="text-[#E4D9FF]">Medicine:</strong> how likely is a disease given a positive test? Doctors must account for how rare the disease is.</li>
          <li><strong className="text-[#E4D9FF]">Spam filters:</strong> Naive Bayes scores each email from its words.</li>
          <li><strong className="text-[#E4D9FF]">Quality control:</strong> a sensor flag is evidence. Bayes tells you how many flags are real defects.</li>
          <li><strong className="text-[#E4D9FF]">AI that learns:</strong> Bayesian methods update a model's belief as new data arrives.</li>
        </ul>
      </Panel>
    </div>
  );
}

