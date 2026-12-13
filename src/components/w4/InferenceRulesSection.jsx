import { useState } from "react";
import { Panel, SectionTitle } from "../shared/ui";
import { RULES } from "./rules";
import { ArgumentForm, TruthToggle } from "./Widgets";

function EnglishArgument({ premises, conclusion }) {
  return (
    <div className="w-full rounded-lg bg-[#130E20] border border-[#2A2140] overflow-hidden">
      <div className="px-4 py-2.5 space-y-1.5">
        {premises.map((line, i) => (
          <p key={i} className="text-sm text-[#E4D9FF]">
            <span className="inline-block w-6 text-[#5B5470] font-mono">{i + 1}.</span>
            {line}
          </p>
        ))}
      </div>
      <div className="h-0.5 bg-[#B48CFF]/70" />
      <div className="px-4 py-2.5 text-sm text-[#F4B942] bg-[#1A1330]">
        <span className="font-mono text-[#B48CFF]">∴</span> {conclusion}
      </div>
    </div>
  );
}

function WhatIsArgument() {
  return (
    <Panel>
      <SectionTitle title="From statements to arguments">
        Rules of inference are built on arguments, so we start by understanding what an argument is.
      </SectionTitle>

      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#0F0A1A] border border-[#7C3AED]/40 p-4">
          <p className="text-xs font-semibold tracking-wide text-[#B48CFF]">WHAT IS AN ARGUMENT?</p>
          <p className="mt-2 text-sm text-[#E4D9FF]">An argument consists of two kinds of statements:</p>
          <ul className="mt-2 space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="font-mono text-[#F4B942]">•</span>
              <span><strong className="text-[#E4D9FF]">Premises:</strong> statements assumed or known to be true as a basis for reasoning.</span>
            </li>
            <li className="flex gap-2">
              <span className="font-mono text-[#F4B942]">•</span>
              <span><strong className="text-[#E4D9FF]">Conclusion:</strong> a statement claimed to follow logically from those premises.</span>
            </li>
          </ul>
        </div>
        <div className="rounded-xl bg-[#0F0A1A] border border-[#F4B942]/40 p-4">
          <p className="text-xs font-semibold tracking-wide text-[#F4B942]">GENERAL FORM</p>
          <p className="mt-2 text-sm text-[#9C93B3]">Standard logical representation for structured premises leading to a conclusion:</p>
          <div className="mt-3">
            <EnglishArgument premises={["Premise 1", "Premise 2", "…", "Premise n"]} conclusion="Conclusion" />
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
        <p className="text-xs font-semibold tracking-wide text-[#4ADE80]">CONCRETE EXAMPLE</p>
        <p className="mt-1 text-sm text-[#9C93B3]">A classic illustration of deductive reasoning:</p>
        <div className="mt-3 max-w-md">
          <EnglishArgument premises={["If it rains, the road is wet.", "It rains."]} conclusion="Therefore, the road is wet." />
        </div>
      </div>
    </Panel>
  );
}

function RuleOfInferenceDefinition() {
  const cards = [
    { n: "01", title: "Definition", body: "A rule of inference is a valid logical pattern that allows us to derive a conclusion from some premises." },
    { n: "02", title: "Truth Preservation", body: "The fundamental property of logical inference: if all premises are true, the conclusion must be true." },
    { n: "03", title: "The Role", body: "Rules of inference serve as the essential building blocks for constructing sound logical arguments and mathematical proofs." },
  ];
  return (
    <Panel>
      <SectionTitle title="What is a rule of inference?">
        Three important ideas: <strong className="text-[#E4D9FF]">premises</strong>, <strong className="text-[#E4D9FF]">conclusion</strong>, and the reasoning between them that must <strong className="text-[#E4D9FF]">preserve the truth</strong>.
      </SectionTitle>
      <div className="mt-4 grid sm:grid-cols-3 gap-3">
        {cards.map((c) => (
          <div key={c.n} className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
            <p className="font-mono text-xs text-[#B48CFF]">{c.n}</p>
            <p className="mt-1 text-sm font-semibold text-white">{c.title}</p>
            <p className="mt-2 text-sm text-[#C9BFE3]">{c.body}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function InferenceMeaning() {
  return (
    <Panel>
      <SectionTitle title="Inference">
        An <strong className="text-[#E4D9FF]">inference</strong> is the process of reaching a conclusion based on evidence or information that we already have.
      </SectionTitle>
      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#0F0A1A] border border-[#4ADE80]/40 p-4">
          <p className="text-sm font-semibold text-white">Better than a guess</p>
          <p className="mt-2 text-sm text-[#C9BFE3]">It is a structured, logical leap formulated through active reasoning, rather than random speculation.</p>
        </div>
        <div className="rounded-xl bg-[#0F0A1A] border border-[#F4B942]/40 p-4">
          <p className="text-sm font-semibold text-white">Supported by evidence</p>
          <p className="mt-2 text-sm text-[#C9BFE3]">Inferences must be firmly anchored in objective observations, proven premises, or text evidence.</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-[#9C93B3]">
        In mathematics, we want our inference to be supported by <strong className="text-[#E4D9FF]">valid reasoning</strong> and <strong className="text-[#E4D9FF]">evidence</strong>.
      </p>
    </Panel>
  );
}

function BeyondTruthTables() {
  return (
    <Panel>
      <SectionTitle title="Beyond truth tables">
        We can always use a truth table to show that an argument form is valid. But this is often tedious — an argument with 10 propositional variables requires <span className="font-mono text-[#F4B942]">2<sup>10</sup> = 1,024</span> rows.
      </SectionTitle>
      <p className="mt-3 text-sm text-[#E4D9FF]">
        Instead, we establish the validity of simple argument forms called <strong>rules of inference</strong>, which serve as building blocks to construct more complex valid arguments.
      </p>
      <div className="mt-4 max-w-xs">
        <ArgumentForm
          premises={[["p", ({ p }) => p], ["p → q", ({ p, q }) => !p || q]]}
          conclusion={["q", ({ q }) => q]}
        />
      </div>
      <p className="mt-2 text-xs text-[#9C93B3]">This one pattern — <span className="font-mono text-[#F4B942]">p, p → q, ∴ q</span> — is Modus Ponens, our first rule of inference.</p>
    </Panel>
  );
}

function ValidVsInvalid() {
  return (
    <Panel>
      <SectionTitle title="Valid vs. invalid arguments">
        Validity is entirely about <strong className="text-[#E4D9FF]">logical form</strong>, not whether the statements represent realistic scenarios or actual facts.
      </SectionTitle>
      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#0F0A1A] border border-[#4ADE80]/40 p-4">
          <p className="text-xs font-semibold tracking-wide text-[#4ADE80]">VALID ARGUMENT</p>
          <p className="mt-2 text-sm text-[#C9BFE3]">The conclusion necessarily follows from the premises. If the premises are true, the conclusion must be true.</p>
          <div className="mt-3">
            <ArgumentForm
              premises={[["p → q", ({ p, q }) => !p || q], ["p", ({ p }) => p]]}
              conclusion={["q", ({ q }) => q]}
            />
          </div>
        </div>
        <div className="rounded-xl bg-[#0F0A1A] border border-[#F87171]/40 p-4">
          <p className="text-xs font-semibold tracking-wide text-[#F87171]">INVALID ARGUMENT</p>
          <p className="mt-2 text-sm text-[#C9BFE3]">The conclusion may be false even when the premises are true. The logical connection is faulty.</p>
          <div className="mt-3">
            <ArgumentForm
              premises={[["p → q", ({ p, q }) => !p || q], ["q", ({ q }) => q]]}
              conclusion={["p", ({ p }) => p]}
            />
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-[#9C93B3]">
        Note: a valid argument does not guarantee the premises are true in real life — it only guarantees that <em>if</em> they are true, the conclusion must be true.
      </p>
    </Panel>
  );
}

function InvalidArgumentExample() {
  return (
    <Panel>
      <SectionTitle title="Invalid arguments in propositional logic">
        Analyze the validity of the following logical argument.
      </SectionTitle>

      <div className="mt-4 rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
        <p className="text-xs font-semibold tracking-wide text-[#B48CFF]">THE ARGUMENT</p>
        <div className="mt-2 text-sm text-[#E4D9FF] space-y-1">
          <p><strong>Premise 1:</strong> If you do every problem in this book, then you will learn discrete mathematics.</p>
          <p><strong>Premise 2:</strong> You learned discrete mathematics.</p>
          <p className="pt-1 border-t border-[#2A2140] text-[#F4B942]"><strong>Conclusion:</strong> Therefore, you did every problem in this book.</p>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
        <p className="text-xs font-semibold tracking-wide text-[#4ADE80]">SOLUTION &amp; ANALYSIS</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Let us define the propositions:</p>
        <div className="mt-2 font-mono text-sm text-[#E4D9FF] space-y-1">
          <p>p : "You did every problem in this book."</p>
          <p>q : "You learned discrete mathematics."</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Argument form:</p>
        <p className="mt-1 font-mono text-sm text-[#F4B942]">((p → q) ∧ q) → p</p>
        <div className="mt-3 rounded-lg bg-[#3A1C22]/40 border border-[#F87171]/40 p-3">
          <p className="text-sm font-semibold text-[#F87171]">Verdict: Invalid</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">This incorrect argument uses the fallacy of <strong>affirming the conclusion</strong>.</p>
          <p className="mt-2 text-sm text-[#C9BFE3]">You can learn discrete mathematics in many ways other than doing every problem in this book (attending lectures, reading, etc.). Thus, the conclusion does not logically follow.</p>
        </div>
      </div>
    </Panel>
  );
}

function Fallacies() {
  return (
    <Panel>
      <SectionTitle title="Fallacies">
        Several common fallacies arise in incorrect arguments. They resemble rules of inference, but are based on <strong className="text-[#E4D9FF]">contingencies</strong> rather than tautologies.
      </SectionTitle>

      <div className="mt-3 rounded-lg bg-[#1A1330] border border-[#2A2140] p-3 text-sm text-[#C9BFE3]">
        <p className="text-xs font-semibold text-[#B48CFF] tracking-wide">KEY CONCEPT</p>
        <p className="mt-1">A contingency can be false in some cases, meaning it cannot serve as a reliable rule of logical inference.</p>
      </div>

      <div className="mt-4 rounded-xl bg-[#0F0A1A] border border-[#F87171]/40 p-4">
        <p className="text-xs font-semibold tracking-wide text-[#F87171]">AFFIRMING THE CONCLUSION</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">The following proposition is <strong>not a tautology</strong> because it is false when p is false and q is true:</p>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">((p → q) ∧ q) → p</p>
        <div className="mt-3 rounded-lg bg-[#3A1C22]/30 border border-[#5C2F37] p-3 text-sm text-[#E4D9FF]">
          <p className="text-xs font-semibold text-[#F87171] tracking-wide">THE FALLACY</p>
          <p className="mt-1">
            Treating the argument with premises <span className="font-mono">p → q</span> and <span className="font-mono">q</span>, and conclusion <span className="font-mono">p</span> as a valid form is incorrect reasoning known as the fallacy of <strong>affirming the conclusion</strong>.
          </p>
        </div>
      </div>
    </Panel>
  );
}

function RuleExplorer() {
  const [ruleId, setRuleId] = useState("mp");
  const [vals, setVals] = useState({ p: true, q: true, r: true });
  const rule = RULES.find((item) => item.id === ruleId);

  const allPremises = rule.premises.every(([, fn]) => fn(vals));
  const concl = rule.conclusion[1](vals);

  return (
    <Panel>
      <SectionTitle title="Test an inference rule">
        Choose a rule and set its truth values. If all the premises are true, a valid rule must also have a true conclusion.
      </SectionTitle>

      <div className="mt-4 flex flex-wrap gap-2">
        {RULES.map((item) => (
          <button
            key={item.id}
            onClick={() => setRuleId(item.id)}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              item.id === ruleId ? "bg-[#7C3AED] border-transparent text-white" : "bg-[#130E20] border-[#2A2140] text-[#9C93B3] hover:text-[#E4D9FF]"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
          <p className="text-xs text-[#9C93B3] mb-2">Set the variables</p>
          <div className="flex flex-wrap gap-2">
            {rule.vars.map((name) => (
              <TruthToggle key={name} name={name} value={vals[name]} onChange={(v) => setVals((cur) => ({ ...cur, [name]: v }))} />
            ))}
          </div>
          <div className="mt-4"><ArgumentForm premises={rule.premises} conclusion={rule.conclusion} values={vals} /></div>
        </div>

        <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
          <p className="text-sm text-[#E4D9FF]">{rule.idea}</p>
          <div className="mt-3 rounded-lg bg-[#130E20] border border-[#2A2140] p-3 text-sm text-[#C9BFE3]">
            <p className="text-xs text-[#9C93B3] mb-1">In words</p>
            {rule.example.map((line, i) => (
              <p key={i} className={i === rule.example.length - 1 ? "mt-1 pt-1 border-t border-[#2A2140] text-[#F4B942]" : ""}>
                {i === rule.example.length - 1 ? "So: " : ""}{line}
              </p>
            ))}
          </div>
          <div className={`mt-3 rounded-lg p-3 text-sm ${allPremises ? (concl ? "bg-[#173626]/40 text-[#4ADE80]" : "bg-[#3A1C22]/40 text-[#F87171]") : "bg-[#1A1330] text-[#9C93B3]"}`}>
            {allPremises
              ? concl
                ? "All premises are true, and the conclusion is true. The rule works here."
                : "All premises are true but the conclusion is false. This never happens for a valid rule."
              : "At least one premise is false, so the rule promises nothing in this row. Try another assignment."}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function RuleSummary() {
  return (
    <Panel>
      <SectionTitle title="Cheat sheet">The eight rules we use most. Each one is a tautology written as an argument.</SectionTitle>
      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        {RULES.map((rule) => (
          <div key={rule.id} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 flex flex-col gap-2">
            <p className="text-sm font-semibold text-[#B48CFF]">{rule.name}</p>
            <ArgumentForm premises={rule.premises} conclusion={rule.conclusion} />
            <p className="text-xs text-[#9C93B3] leading-relaxed">{rule.idea}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

const QUIZ = [
  { text: ["If the server crashes, the site goes down.", "The server crashes."], concl: "The site goes down.", answer: "mp", why: "The hypothesis of the conditional is given, so we conclude the consequent." },
  { text: ["If the alarm rings, I wake up.", "I did not wake up."], concl: "The alarm did not ring.", answer: "mt", why: "The consequent is denied, so the hypothesis is denied." },
  { text: ["If I get the job, I move.", "If I move, I need a car."], concl: "If I get the job, I need a car.", answer: "hs", why: "Two conditionals share the middle statement, so they chain." },
  { text: ["Tea or coffee is served.", "Tea is not served."], concl: "Coffee is served.", answer: "ds", why: "One option of an OR is eliminated, which leaves the other." },
  { text: ["Ana is a student and Ana is a tutor."], concl: "Ana is a tutor.", answer: "simp", why: "We keep one side of a true AND." },
  { text: ["The test passed.", "The build is green."], concl: "The test passed and the build is green.", answer: "conj", why: "Two separate truths are combined with AND." },
  { text: ["The file is saved."], concl: "The file is saved or the file is deleted.", answer: "add", why: "We widen a true statement with OR. Only one side needs to be true." },
];

function IdentifyQuiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const item = QUIZ[index];
  const done = index >= QUIZ.length;

  function choose(id) {
    if (picked) return;
    setPicked(id);
    if (id === item.answer) setScore((s) => s + 1);
  }
  function next() {
    setPicked(null);
    setIndex((i) => i + 1);
  }
  function restart() {
    setIndex(0); setPicked(null); setScore(0);
  }

  return (
    <Panel>
      <SectionTitle title="Which rule is this?">Read the argument and name the rule of inference that justifies it.</SectionTitle>
      {done ? (
        <div className="mt-4 rounded-xl bg-[#0F0A1A] border border-[#211934] p-5 text-center">
          <p className="text-2xl font-heading text-white">{score} / {QUIZ.length}</p>
          <p className="mt-1 text-sm text-[#9C93B3]">{score === QUIZ.length ? "Perfect. You can spot every rule." : "Review the cheat sheet above and try again."}</p>
          <button onClick={restart} className="mt-4 px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm">Try again</button>
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
          <p className="text-xs text-[#9C93B3]">Question {index + 1} of {QUIZ.length}</p>
          <div className="mt-2 text-[#E4D9FF] text-sm">
            {item.text.map((line) => <p key={line}>{line}</p>)}
            <p className="mt-1 pt-1 border-t border-[#2A2140] text-[#F4B942]">Therefore: {item.concl}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {RULES.map((rule) => {
              const isAnswer = rule.id === item.answer;
              const state = !picked ? "idle" : isAnswer ? "right" : picked === rule.id ? "wrong" : "idle";
              return (
                <button
                  key={rule.id}
                  onClick={() => choose(rule.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm border transition ${
                    state === "right" ? "bg-[#173626]/60 border-[#4ADE80] text-[#4ADE80]"
                    : state === "wrong" ? "bg-[#3A1C22]/60 border-[#F87171] text-[#F87171]"
                    : "bg-[#130E20] border-[#2A2140] text-[#C9BFE3] hover:border-[#7C3AED]/60"
                  }`}
                >
                  {rule.name}
                </button>
              );
            })}
          </div>
          {picked && (
            <div className="mt-3">
              <p className="text-sm text-[#C9BFE3]">
                {picked === item.answer ? "Correct. " : `Not quite, it is ${RULES.find((r) => r.id === item.answer).name}. `}{item.why}
              </p>
              <button onClick={next} className="mt-3 px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm">{index === QUIZ.length - 1 ? "See score" : "Next"}</button>
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}

export default function InferenceRulesSection() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">WEEK 6 - RULES OF INFERENCE</p>
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-white">Rules of inference</h2>
        <p className="mt-2 text-[#9C93B3] max-w-3xl">Arguments, validity, and the rules of inference we chain together to build valid proofs one step at a time.</p>
      </div>
      <WhatIsArgument />
      <RuleOfInferenceDefinition />
      <InferenceMeaning />
      <BeyondTruthTables />
      <ValidVsInvalid />
      <InvalidArgumentExample />
      <Fallacies />
      <RuleExplorer />
      <RuleSummary />
      <IdentifyQuiz />
    </div>
  );
}
