import { useState } from "react";

const GOLD = "#F4B942";
const GREEN = "#4ADE80";
const RED = "#F87171";
const PURPLE = "#B48CFF";

// Q1 data: the exact relation from the practice question.
const Q1_MAP = { 1: "a", 2: "c", 3: "c" };
const Q1_INPUTS = ["1", "2", "3"];
const Q1_OUTPUTS = ["a", "b", "c", "d"];
const Q1_RANGE = ["a", "c"];

const Q1_STEPS = [
  {
    chip: "Given",
    mode: "given",
    title: "Read the relation as a set of pairs",
    formula: "A = {1, 2, 3}\nB = {a, b, c, d}\nf = {(1,a), (2,c), (3,c)}",
    explain:
      "The first coordinate of each pair is the input, the second is the output. Click an input circle on the left to trace one arrow, or click an output circle on the right to ask which inputs point to it.",
    observe: "In the given relation, each input has exactly one outgoing arrow, and c receives two arrows.",
  },
  {
    chip: "Function?",
    mode: "function",
    title: "Every input has exactly one arrow",
    formula: "1 → a\n2 → c\n3 → c\neach input appears exactly once → f is a function ✓",
    explain:
      "A relation fails to be a function when some input has two arrows or no arrow. Here 1, 2 and 3 each have exactly one output, so f : A → B is a function. Use the sandbox button under the diagram to add (1, d) and watch the rule break.",
    observe: "In the given relation, no input is missing an arrow and none has two arrows, so the rule qualifies as a function.",
  },
  {
    chip: "Domain / range",
    mode: "domain",
    title: "Domain, codomain, range",
    formula: "domain = A = {1, 2, 3}\ncodomain = B = {a, b, c, d}\nrange = {a, c}",
    explain:
      "The domain is the set of inputs actually used, the codomain is the declared target set, and the range keeps only the outputs that an arrow lands on. Here b and d sit inside B but no arrow reaches them.",
    observe: "Green circles are in the range. Dashed circles are inside the codomain but never hit.",
  },
  {
    chip: "Injective?",
    mode: "injective",
    title: "Two inputs share c, so not injective",
    formula: "f(2) = c and f(3) = c\n2 ≠ 3 but f(2) = f(3)\n→ NOT injective ✗",
    explain:
      "Injectivity forbids collisions: different inputs must give different outputs. The two red arrows landing on c are a single counterexample, and one counterexample is enough to disprove the claim.",
    observe: "The dashed halo marks the collision: two different inputs share one output.",
  },
  {
    chip: "Surjective?",
    mode: "surjective",
    title: "b and d are never hit, so not surjective",
    formula: "range = {a, c}\ncodomain = {a, b, c, d}\nrange ≠ codomain → NOT surjective ✗",
    explain:
      "Surjectivity asks every target to have at least one preimage. Click b or d: nothing points to them, so the range is strictly smaller than the codomain.",
    observe: "The red dashed circles are the missed targets b and d: no arrow lands there.",
  },
  {
    chip: "Answer",
    mode: "answer",
    title: "All the answers together",
    formula:
      "function?  YES\ndomain {1,2,3}, codomain {a,b,c,d}, range {a,c}\ninjective?  NO, because f(2) = f(3)\nsurjective?  NO, because b and d are missed\n→ f is not bijective",
    explain:
      "Since f is neither injective nor surjective, it is not bijective and has no inverse f⁻¹ : B → A.",
    observe: "Every “no” is backed by one concrete counterexample: a collision at c, and two missed targets.",
    answer: "f is a function. Domain {1,2,3}, codomain {a,b,c,d}, range {a,c}. Not injective (f(2) = f(3)) and not surjective (b, d unused).",
  },
];

const Q2_STEPS = [
  {
    chip: "ℤ · injective",
    mode: "Z",
    title: "Over the integers: no two inputs collide",
    formula: "f(x) = 3x − 2,  x ∈ ℤ\n3a − 2 = 3b − 2\n⇒ 3a = 3b ⇒ a = b\n→ injective ✓",
    explain:
      "Assume two integers a and b have the same output. Adding 2 and dividing by 3 recovers a = b, so no two different integers can share an output. Click inputs on the left to see that each input owns a separate arrow.",
    observe: "Each arrow leaves a different x and lands on a different y: no collisions.",
  },
  {
    chip: "ℤ · surjective?",
    mode: "Z",
    title: "Over the integers: y = 0 is missed",
    formula:
      "solve 3x − 2 = y\nx = (y + 2) / 3\nfor y = 0: x = 2/3 ∉ ℤ\n→ NOT surjective ✗\nrange = {…, −8, −5, −2, 1, 4, 7, …}",
    explain:
      "Surjectivity must work for every integer y. The target 0 would need x = 2/3, which is not an integer. Click 0 in the diagram: no arrow reaches it. Only integers congruent to 1 mod 3 are outputs.",
    observe: "Target 0 has no incoming arrow, while 7 does — one missed target disproves surjectivity.",
  },
  {
    chip: "ℝ · bijective",
    mode: "R",
    title: "Over the reals: every y has a preimage",
    formula:
      "f : ℝ → ℝ,  f(x) = 3x − 2\nfor any y ∈ ℝ: x = (y + 2)/3 ∈ ℝ\nand f((y + 2)/3) = y\n→ surjective ✓ (injective already ✓)\n→ bijective ✓",
    explain:
      "The same formula now accepts every real x. For any chosen target y, x = (y + 2)/3 exists and is real, so nothing is missed. Move the target slider and watch the preimage slide along the line.",
    observe: "The dashed target line always meets the gold line at a real x, no matter where you drag it.",
  },
  {
    chip: "Answer",
    mode: "R",
    title: "Same rule, different codomain",
    formula:
      "ℤ → ℤ: injective, NOT surjective\nℝ → ℝ: injective + surjective → bijective\nf⁻¹(y) = (y + 2) / 3 on ℝ",
    explain:
      "Changing the declared domain and codomain changes the classification even though the formula is unchanged. Over ℤ the range {3k − 2} is a proper subset of ℤ; over ℝ the range is all of ℝ, so the inverse exists.",
    observe: "Only the declared universe changed. The formula, and therefore the algebra, stayed exactly the same.",
    answer:
      "As ℤ → ℤ: injective but not surjective (0 has no integer preimage). As ℝ → ℝ: bijective, with f⁻¹(y) = (y + 2)/3.",
  },
];

function Brief({ given, asked }) {
  return (
    <div className="mt-3 grid sm:grid-cols-2 gap-2">
      <div className="rounded-lg bg-[#130E20] border border-[#7C3AED]/40 p-3">
        <p className="text-[11px] font-semibold tracking-wide text-[#B48CFF]">GIVEN</p>
        <div className="mt-1 space-y-1 text-sm text-[#E4D9FF]">
          {given.map((line) => <p key={line} className="font-mono break-words">{line}</p>)}
        </div>
      </div>
      <div className="rounded-lg bg-[#130E20] border border-[#F4B942]/40 p-3">
        <p className="text-[11px] font-semibold tracking-wide text-[#F4B942]">ASKED</p>
        <div className="mt-1 space-y-1 text-sm text-[#E4D9FF]">
          {asked.map((line) => <p key={line}>{line}</p>)}
        </div>
      </div>
    </div>
  );
}

function StepChips({ steps, idx, goto }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {steps.map((s, n) => (
        <button
          key={s.chip}
          onClick={() => goto(n)}
          className={`px-2.5 py-1 rounded-full text-xs font-mono border transition ${
            n === idx
              ? "bg-[#F4B942] text-[#130E20] border-transparent font-semibold"
              : n < idx
                ? "border-[#4ADE80]/50 text-[#4ADE80]"
                : "border-[#2A2140] text-[#9C93B3] hover:text-white"
          }`}
        >
          {s.chip}
        </button>
      ))}
    </div>
  );
}

function Controls({ idx, last, goto }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={() => goto(idx - 1)} disabled={idx === 0} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white disabled:opacity-40">Back</button>
      <button onClick={() => goto(idx + 1)} disabled={idx >= last} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white disabled:opacity-40">Next</button>
      <button onClick={() => goto(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
      <span className="font-mono text-xs text-[#9C93B3]">step {idx + 1} of {last + 1}</span>
    </div>
  );
}

function StepBody({ step }) {
  return (
    <div>
      <p className="text-xs font-mono text-[#9C93B3]">walkthrough · {step.chip}</p>
      <h4 className="mt-1 font-heading text-lg font-semibold text-white">{step.title}</h4>
      <div className="mt-2 rounded-lg bg-[#0F0A1A] border border-[#2A2140] p-3">
        <p className="font-mono text-sm text-[#F4B942] whitespace-pre-wrap break-words">{step.formula}</p>
      </div>
      <p className="mt-2 text-sm text-[#C9BFE3]">{step.explain}</p>
      {step.observe && (
        <div className="mt-3 rounded-lg border border-[#2A2140] bg-[#0B0714] p-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#9C93B3]">WHAT TO NOTICE</p>
          <p className="mt-1 text-sm text-[#C9BFE3]">{step.observe}</p>
        </div>
      )}
      {step.answer && (
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3">
          <p className="text-xs font-semibold tracking-wide text-[#4ADE80]">ANSWER</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">{step.answer}</p>
        </div>
      )}
    </div>
  );
}


const Q1_DY = { 1: 78, 2: 160, 3: 242 };
const Q1_CY = { a: 52, b: 124, c: 196, d: 268 };

function q1Arrow(y1, y2) {
  return `M 114 ${y1} C 168 ${y1}, 212 ${y2}, 266 ${y2}`;
}

function Q1Mapping({ mode, activeIn, activeOut, extra, showRange, onIn, onOut }) {
  const tone = (src, tgt) => {
    if (extra && src === "1" && tgt === "d") return "bad";
    if (activeIn === src || activeOut === tgt) return "focus";
    if (mode === "injective" && tgt === "c") return "collide";
    return "idle";
  };
  const stroke = { idle: "#6B5B95", focus: GOLD, collide: RED, bad: RED };
  const marker = { idle: "q1-idle", focus: "q1-gold", collide: "q1-red", bad: "q1-red" };
  const probing = activeIn !== null || activeOut !== null;

  return (
    <svg viewBox="0 0 380 330" className="w-full h-auto" role="img" aria-label="Mapping diagram for f from A to B">
      <defs>
        <marker id="q1-idle" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#6B5B95" /></marker>
        <marker id="q1-gold" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill={GOLD} /></marker>
        <marker id="q1-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill={RED} /></marker>
      </defs>

      <ellipse cx="92" cy="160" rx="64" ry="132" fill="#120C22" stroke="#7C3AED" strokeWidth="1.5" />
      <ellipse cx="288" cy="164" rx="66" ry="144" fill="#101A17" stroke="#2F6B46" strokeWidth="1.5" />
      <text x="92" y="16" textAnchor="middle" fill={PURPLE} fontSize="13" fontWeight="600">A · domain</text>
      <text x="288" y="15" textAnchor="middle" fill={GREEN} fontSize="13" fontWeight="600">B · codomain</text>

      {Q1_INPUTS.map((src) => {
        const tgt = Q1_MAP[src];
        const state = tone(src, tgt);
        const focused = state === "focus";
        const offset = src === "2" ? -10 : src === "3" ? 10 : 0;
        return (
          <path
            key={`arrow-${src}`}
            d={q1Arrow(Q1_DY[src] + offset / 2, Q1_CY[tgt] + offset)}
            fill="none"
            stroke={stroke[state]}
            strokeWidth={focused || state === "collide" ? 3 : 2}
            strokeDasharray={state === "bad" ? "5 4" : undefined}
            markerEnd={`url(#${marker[state]})`}
            opacity={probing && !focused ? 0.35 : 1}
          />
        );
      })}

      {extra && (
        <path
          d={q1Arrow(Q1_DY[1] - 8, Q1_CY.d - 6)}
          fill="none"
          stroke={RED}
          strokeWidth="2.5"
          strokeDasharray="5 4"
          markerEnd="url(#q1-red)"
        />
      )}

      {Q1_INPUTS.map((src) => {
        const conflict = extra && src === "1";
        const active = activeIn === src || (activeOut !== null && Q1_MAP[src] === activeOut);
        return (
          <g key={`in-${src}`} onClick={() => onIn(src)} style={{ cursor: "pointer" }}>
            <title>{`input ${src}`}</title>
            <circle cx="92" cy={Q1_DY[src]} r="21" fill={conflict ? "#2A1218" : active ? "#33264F" : "#1A1330"} stroke={conflict ? RED : active ? GOLD : PURPLE} strokeWidth={conflict || active ? 3 : 2} />
            <text x="92" y={Q1_DY[src] + 5} textAnchor="middle" fill="#E4D9FF" fontSize="15" fontWeight="600">{src}</text>
          </g>
        );
      })}

      {Q1_OUTPUTS.map((out) => {
        const inRange = showRange && Q1_RANGE.includes(out);
        const missed = showRange && !inRange;
        const hotMiss = missed && (mode === "surjective" || mode === "answer" || activeOut === out);
        const sandbox = extra && out === "d";
        const collision = out === "c" && (mode === "injective" || mode === "answer");
        const active = activeOut === out;
        return (
          <g key={`out-${out}`} onClick={() => onOut(out)} style={{ cursor: "pointer" }}>
            <title>{`output ${out}`}</title>
            {collision && <circle cx="288" cy={Q1_CY[out]} r="28" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="3 3" />}
            <circle
              cx="288"
              cy={Q1_CY[out]}
              r="21"
              fill={active ? "#3A2B12" : inRange ? "#16301F" : "#0F0A1A"}
              stroke={active ? GOLD : hotMiss || sandbox ? RED : inRange ? GREEN : "#5B5470"}
              strokeWidth={active ? 3 : 2}
              strokeDasharray={hotMiss || sandbox ? "5 4" : missed ? "4 4" : undefined}
            />
            <text x="288" y={Q1_CY[out] + 5} textAnchor="middle" fill="#E4D9FF" fontSize="15" fontWeight="600">{out}</text>
          </g>
        );
      })}

      <text x="190" y="322" textAnchor="middle" fill="#9C93B3" fontSize="11">
        {showRange ? "range = {a, c} · b and d are never hit" : "arrows show where each input lands"}
      </text>
    </svg>
  );
}


function Q1Lab({ initialStep = 0 }) {
  const [idx, setIdx] = useState(Math.max(0, Math.min(Q1_STEPS.length - 1, initialStep)));
  const [activeIn, setActiveIn] = useState(null);
  const [activeOut, setActiveOut] = useState(null);
  const [extra, setExtra] = useState(false);
  const last = Q1_STEPS.length - 1;
  const step = Q1_STEPS[idx];

  const goto = (n) => {
    setIdx(Math.max(0, Math.min(last, n)));
    setActiveIn(null);
    setActiveOut(null);
    setExtra(false);
  };
  const pickIn = (value) => {
    setActiveOut(null);
    setActiveIn((current) => (current === value ? null : value));
  };
  const pickOut = (value) => {
    setActiveIn(null);
    setActiveOut((current) => (current === value ? null : value));
  };
  const preimages = activeOut ? Q1_INPUTS.filter((key) => Q1_MAP[key] === activeOut) : [];
  const sameOutput = activeIn ? Q1_INPUTS.filter((key) => Q1_MAP[key] === Q1_MAP[activeIn]) : [];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-[#9C93B3]">Q1 · f : A → B</span>
        <Controls idx={idx} last={last} goto={goto} />
      </div>
      <StepChips steps={Q1_STEPS} idx={idx} goto={goto} />
      <Brief
        given={["A = {1, 2, 3}", "B = {a, b, c, d}", "f = {(1,a), (2,c), (3,c)}"]}
        asked={["Is f a function A → B?", "Domain, codomain, range?", "Injective? Surjective?"]}
      />

      <div className="mt-3 grid xl:grid-cols-2 gap-3 items-start">
        <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
          <Q1Mapping mode={step.mode} activeIn={activeIn} activeOut={activeOut} extra={extra} showRange={idx >= 2} onIn={pickIn} onOut={pickOut} />

          <div className="mt-2 flex flex-wrap gap-2">
            <button onClick={() => setExtra((v) => !v)} className="px-3 py-2 rounded-lg bg-[#7C3AED] text-white text-xs font-semibold">
              {extra ? "Remove the pair (1, d)" : "Try adding the pair (1, d)"}
            </button>
            <button onClick={() => { setActiveIn(null); setActiveOut(null); setExtra(false); }} className="px-3 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] hover:text-white text-xs">
              Clear all
            </button>
          </div>

          {activeIn && (
            <p className="mt-2 text-sm text-[#E4D9FF]">
              You traced input <span className="font-mono text-[#F4B942]">{activeIn}</span>: f({activeIn}) = <span className="font-mono text-[#F4B942]">{Q1_MAP[activeIn]}</span>.
              {sameOutput.length > 1 && <span className="text-[#F87171]"> Inputs {"{"}{sameOutput.join(", ")}{"}"} all share that output — a collision.</span>}
            </p>
          )}
          {activeOut && (
            preimages.length > 0 ? (
              <p className="mt-2 text-sm text-[#E4D9FF]">
                Preimage(s) of <span className="font-mono text-[#F4B942]">{activeOut}</span>: {"{"}{preimages.join(", ")}{"}"} — so {activeOut} is in the range.
              </p>
            ) : (
              <p className="mt-2 text-sm text-[#F87171]">
                No input maps to {activeOut}, so {activeOut} is never hit. That is a missing target, not a function-rule failure.
              </p>
            )
          )}
          {!activeIn && !activeOut && (
            <p className="mt-2 text-xs text-[#9C93B3]">Click an input circle (left) to follow its arrow, or an output circle (right) to list its preimages.</p>
          )}

          {extra && (
            <p className="mt-2 rounded-lg bg-[#2A1218] border border-[#F87171]/40 p-2 text-xs text-[#FCA5A5]">
              Sandbox: with (1, d) added, input 1 has TWO outputs (a and d). The relation is no longer a function. This is exactly the rule tested in step 2.
            </p>
          )}
        </div>

        <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
          <StepBody step={step} />
        </div>
      </div>
    </div>
  );
}


const Z_XS = [-2, -1, 0, 1, 2, 3];
const Z_TARGETS = [-8, -5, -2, 0, 1, 4, 7];
const Z_DY = [52, 99, 146, 193, 240, 287];
const Z_TY = [44, 85, 126, 167, 208, 249, 290];

function zArrow(y1, y2) {
  return `M 106 ${y1} C 155 ${y1}, 224 ${y2}, 274 ${y2}`;
}

function ZMapping({ activeX, activeY, showMissed, onX, onY }) {
  const preimageOf = (y) => Z_XS.find((x) => 3 * x - 2 === y);
  const probing = activeY !== null;

  return (
    <svg viewBox="0 0 380 330" className="w-full h-auto" role="img" aria-label="Integer mapping diagram for f of x equals 3x minus 2">
      <defs>
        <marker id="z-idle" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#6B5B95" /></marker>
        <marker id="z-gold" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill={GOLD} /></marker>
      </defs>

      <text x="80" y="14" textAnchor="middle" fill={PURPLE} fontSize="12" fontWeight="600">x ∈ ℤ (window)</text>
      <text x="300" y="14" textAnchor="middle" fill={GREEN} fontSize="12" fontWeight="600">y ∈ ℤ</text>

      {Z_XS.map((x, i) => {
        const y = 3 * x - 2;
        const focused = activeX === x || (activeY !== null && preimageOf(activeY) === x);
        return (
          <path
            key={`z-arrow-${x}`}
            d={zArrow(Z_DY[i], Z_TY[Z_TARGETS.indexOf(y)])}
            fill="none"
            stroke={focused ? GOLD : "#6B5B95"}
            strokeWidth={focused ? 3 : 1.8}
            markerEnd={focused ? "url(#z-gold)" : "url(#z-idle)"}
            opacity={probing && !focused ? 0.4 : 1}
          />
        );
      })}

      {Z_XS.map((x, i) => {
        const focused = activeX === x || (activeY !== null && preimageOf(activeY) === x);
        return (
          <g key={`z-in-${x}`} onClick={() => onX(x)} style={{ cursor: "pointer" }}>
            <title>{`input ${x}`}</title>
            <circle cx="80" cy={Z_DY[i]} r="19" fill={focused ? "#33264F" : "#1A1330"} stroke={focused ? GOLD : PURPLE} strokeWidth={focused ? 3 : 2} />
            <text x="80" y={Z_DY[i] + 5} textAnchor="middle" fill="#E4D9FF" fontSize="14" fontWeight="600">{x}</text>
          </g>
        );
      })}

      {Z_TARGETS.map((y, i) => {
        const pre = preimageOf(y);
        const active = activeY === y;
        const missing = pre === undefined;
        const missed = missing && (showMissed || active);
        const unknown = missing && !showMissed && !active;
        return (
          <g key={`z-out-${y}`} onClick={() => onY(y)} style={{ cursor: "pointer" }}>
            <title>{`target ${y}`}</title>
            {active && missed && <circle cx="300" cy={Z_TY[i]} r="26" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="3 3" />}
            <circle
              cx="300"
              cy={Z_TY[i]}
              r="19"
              fill={active ? (missed ? "#2A1218" : "#3A2B12") : unknown ? "#0F0A1A" : missed ? "#0F0A1A" : "#16301F"}
              stroke={active ? (missed ? RED : GOLD) : unknown ? "#5B5470" : missed ? RED : GREEN}
              strokeWidth={active ? 3 : 2}
              strokeDasharray={missed ? "5 4" : undefined}
            />
            <text x="300" y={Z_TY[i] + 5} textAnchor="middle" fill={missed ? "#FCA5A5" : "#E4D9FF"} fontSize="14" fontWeight="600">{y}</text>
          </g>
        );
      })}

      <text x="190" y="324" textAnchor="middle" fill="#9C93B3" fontSize="11">
        {showMissed ? "0 ∈ ℤ is dashed: no integer x gives 3x − 2 = 0" : "a window of integer inputs and integer targets"}
      </text>
    </svg>
  );
}

function RealGraph({ target, preimage }) {
  const px = (x) => 46 + ((x + 2.5) / 5.7) * 314;
  const py = (y) => 226 - ((y + 9) / 17) * 200;
  const originY = py(0);
  const originX = px(0);
  const xLabel = Number.isInteger(preimage) ? preimage : `${target + 2}/3`;

  return (
    <svg viewBox="0 0 380 260" className="w-full h-auto" role="img" aria-label="Graph of the line y equals 3x minus 2">
      <defs>
        <clipPath id="rg-plot"><rect x="46" y="26" width="314" height="200" /></clipPath>
        <marker id="rg-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2A2140" /></marker>
      </defs>

      <rect x="46" y="26" width="314" height="200" fill="#0B0714" stroke="#211934" />

      {[-8, -5, -2, 4, 7].map((y) => (
        <g key={`rg-y-${y}`}>
          <line x1="46" y1={py(y)} x2="360" y2={py(y)} stroke="#1A1330" strokeWidth="1" />
          <text x="42" y={py(y) + 4} textAnchor="end" fill="#6B5B95" fontSize="10">{y}</text>
        </g>
      ))}
      {[-2, -1, 1, 2, 3].map((x) => (
        <g key={`rg-x-${x}`}>
          <line x1={px(x)} y1="26" x2={px(x)} y2="226" stroke="#1A1330" strokeWidth="1" />
          <text x={px(x)} y="240" textAnchor="middle" fill="#6B5B95" fontSize="10">{x}</text>
        </g>
      ))}

      <g clipPath="url(#rg-plot)">
        <line x1={px(-2.5)} y1={py(-9.5)} x2={px(3.2)} y2={py(7.6)} stroke={GOLD} strokeWidth="2.5" />
        <line x1="46" y1={py(target)} x2="360" y2={py(target)} stroke={GREEN} strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1={px(preimage)} y1={py(target)} x2={px(preimage)} y2={originY} stroke={GREEN} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
        <circle cx={px(preimage)} cy={py(target)} r="5" fill={GOLD} stroke="#130E20" strokeWidth="2" />
      </g>

      <line x1="46" y1={originY} x2="360" y2={originY} stroke="#4A4066" strokeWidth="1.5" markerEnd="url(#rg-arrow)" />
      <line x1={originX} y1="226" x2={originX} y2="26" stroke="#4A4066" strokeWidth="1.5" markerEnd="url(#rg-arrow)" />
      <text x="366" y={originY + 4} fill="#9C93B3" fontSize="11">x</text>
      <text x={originX + 6} y="22" fill="#9C93B3" fontSize="11">y</text>

      <text x="196" y="250" textAnchor="middle" fill="#9C93B3" fontSize="10">
        {`target y = ${target} → x = (${target} + 2)/3 = ${xLabel}`}
      </text>
    </svg>
  );
}


function Q2Lab({ initialStep = 0 }) {
  const [idx, setIdx] = useState(Math.max(0, Math.min(Q2_STEPS.length - 1, initialStep)));
  const [activeX, setActiveX] = useState(1);
  const [activeY, setActiveY] = useState(initialStep === 1 ? 0 : null);
  const [realTarget, setRealTarget] = useState(0);
  const last = Q2_STEPS.length - 1;
  const step = Q2_STEPS[idx];
  const mode = step.mode;

  const goto = (n) => {
    const next = Math.max(0, Math.min(last, n));
    setIdx(next);
    setActiveY(next === 1 ? 0 : null);
  };
  const preimageRaw = (y) => (y + 2) / 3;
  const preimageLabel = (y) => (Number.isInteger(preimageRaw(y)) ? preimageRaw(y) : `${y + 2}/3`);
  const realPreimage = preimageRaw(realTarget);
  const realLabel = Number.isInteger(realPreimage) ? realPreimage : `${realTarget + 2}/3`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-[#9C93B3]">Q2 · f(x) = 3x − 2</span>
        <Controls idx={idx} last={last} goto={goto} />
      </div>
      <StepChips steps={Q2_STEPS} idx={idx} goto={goto} />
      <Brief
        given={["f(x) = 3x − 2", "same formula, two declarations"]}
        asked={["ℤ → ℤ: injective? surjective?", "ℝ → ℝ: injective? surjective?", "Where does f⁻¹ exist?"]}
      />

      <div className="mt-3 grid xl:grid-cols-2 gap-3 items-start">
        <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-[#9C93B3]">interactive diagram</span>
            <span className={`px-2 py-0.5 rounded-full font-mono text-[11px] border ${mode === "Z" ? "border-[#7C3AED] text-[#B48CFF]" : "border-[#4ADE80] text-[#4ADE80]"}`}>
              {mode === "Z" ? "ℤ → ℤ" : "ℝ → ℝ"}
            </span>
          </div>

          {mode === "Z" ? (
            <div className="mt-2">
              <ZMapping activeX={activeX} activeY={activeY} showMissed={idx >= 1} onX={setActiveX} onY={(y) => setActiveY((cur) => (cur === y ? null : y))} />
              <p className="text-sm text-[#E4D9FF]">
                f(<span className="font-mono text-[#F4B942]">{activeX}</span>) = 3·{activeX} − 2 = <span className="font-mono text-[#F4B942]">{3 * activeX - 2}</span>
              </p>
              <p className="mt-1 text-xs text-[#9C93B3]">Click a y on the right (or a button) to test whether it has an integer preimage.</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {Z_TARGETS.map((y) => (
                  <button
                    key={y}
                    onClick={() => setActiveY((cur) => (cur === y ? null : y))}
                    className={`px-2.5 py-1 rounded-lg border font-mono text-xs ${activeY === y ? "bg-[#F4B942] text-[#130E20] border-transparent font-semibold" : "border-[#2A2140] text-[#9C93B3] hover:text-white"}`}
                  >
                    y = {y}
                  </button>
                ))}
              </div>
              {activeY !== null && (
                Number.isInteger(preimageRaw(activeY)) ? (
                  <p className="mt-2 rounded-lg bg-[#0F1F16] border border-[#4ADE80]/40 p-2 text-sm text-[#E4D9FF]">
                    Target {activeY}: x = {preimageLabel(activeY)} ∈ ℤ and f({preimageLabel(activeY)}) = {activeY} ✓
                  </p>
                ) : (
                  <p className="mt-2 rounded-lg bg-[#2A1218] border border-[#F87171]/40 p-2 text-sm text-[#FCA5A5]">
                    Target {activeY}: x = {preimageLabel(activeY)} ∉ ℤ → no integer preimage. This target is never hit, so f is not surjective.
                  </p>
                )
              )}
            </div>
          ) : (
            <div className="mt-2">
              <RealGraph target={realTarget} preimage={realPreimage} />
              <label className="mt-1 block text-xs text-[#9C93B3]" htmlFor="q2-real-target">Drag the target y and watch the preimage:</label>
              <input
                id="q2-real-target"
                type="range"
                min="-8"
                max="7"
                step="0.5"
                value={realTarget}
                onChange={(event) => setRealTarget(Number(event.target.value))}
                className="mt-1 w-full"
                style={{ accentColor: GOLD }}
              />
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm text-[#F4B942]">y = {realTarget}</span>
                <span className="text-[#9C93B3]">→</span>
                <span className="font-mono text-sm text-[#4ADE80]">x = (y + 2)/3 = {realLabel}</span>
                <span className="text-xs text-[#4ADE80]">exists in ℝ ✓</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[0, 7, -8].map((y) => (
                  <button key={y} onClick={() => setRealTarget(y)} className={`px-2.5 py-1 rounded-lg border font-mono text-xs ${realTarget === y ? "bg-[#4ADE80] text-[#130E20] border-transparent font-semibold" : "border-[#2A2140] text-[#9C93B3] hover:text-white"}`}>
                    y = {y}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#9C93B3]">The grid is only a window. The formula x = (y + 2)/3 works for every real y, so no target is missed.</p>
            </div>
          )}
        </div>

        <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
          <StepBody step={step} />
        </div>
      </div>
    </div>
  );
}


export default function FunctionsPracticeLab({ initialLab = "q1", initialStep = 0 }) {
  const [lab, setLab] = useState(initialLab);

  return (
    <div>
      <p className="mt-2 text-sm text-[#C9BFE3]">
        Work the two practice questions directly on the diagrams. Every step changes the highlighting: trace an arrow, test a target, and decide
        whether the map is injective or surjective before you open the answer.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg border border-[#2A2140] overflow-hidden">
          {[["q1", "Q1 · Mapping A → B"], ["q2", "Q2 · ℤ vs ℝ"]].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setLab(key)}
              className={`px-3 py-2 text-xs sm:text-sm ${lab === key ? "bg-[#F4B942] text-[#130E20] font-semibold" : "text-[#9C93B3] hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#9C93B3]">Click any circle to trace its arrows.</span>
      </div>

      <div className="mt-3">
        {lab === "q1" ? <Q1Lab initialStep={initialStep} /> : <Q2Lab initialStep={initialStep} />}
      </div>
    </div>
  );
}


