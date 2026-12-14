import { useEffect, useState } from "react";

const COLOR = { a: "#7C3AED", b: "#4ADE80", both: "#F4B942", out: "#38BDF8" };

const POS = {
  1: [112, 100],
  2: [108, 142],
  3: [179, 100],
  4: [184, 142],
  5: [252, 100],
  6: [256, 142],
  7: [46, 212],
  8: [314, 212],
};

const SUBSETS = ["∅", "{a}", "{b}", "{c}", "{a,b}", "{a,c}", "{b,c}", "{a,b,c}"];
const PAIRS = ["{a,b}", "{a,c}", "{b,c}"];
const PRODUCT = ["a", "b", "c"].flatMap((x) => ["a", "b", "c"].map((y) => `(${x},${y})`));

const QUIZ = {
  q1: {
    tab: "Q1 · Operations",
    given: [
      "U = {1, 2, 3, 4, 5, 6, 7, 8}",
      "A = {1, 2, 3, 4}",
      "B = {3, 4, 5, 6}",
    ],
    asked: [
      "(a) Find A ∪ B and A ∩ B.",
      "(b) Find A − B.",
      "(c) Find (A ∪ B)ᶜ inside U.",
    ],
    answer:
      "A ∪ B = {1, 2, 3, 4, 5, 6}; A ∩ B = {3, 4}; A − B = {1, 2}; (A ∪ B)ᶜ = {7, 8}.",
    steps: [
      {
        chip: "Given",
        title: "Read the three sets",
        region: "none",
        elements: [],
        formula: "U = {1, 2, 3, 4, 5, 6, 7, 8}\nA = {1, 2, 3, 4}\nB = {3, 4, 5, 6}",
        explain:
          "Every answer must come from these lists. The rectangle is U, so numbers 7 and 8 exist even though neither circle contains them.",
      },
      {
        chip: "A ∪ B",
        title: "Union: keep everything in A or B",
        region: "union",
        elements: [1, 2, 3, 4, 5, 6],
        result: "{1, 2, 3, 4, 5, 6}",
        count: 6,
        formula: "A ∪ B = {x ∣ x ∈ A ∨ x ∈ B}\nA ∪ B = {1, 2, 3, 4, 5, 6}",
        explain:
          "Shade both circles. The numbers 3 and 4 sit in the overlap, but a set lists each element once, so the union has six elements, not eight.",
      },
      {
        chip: "A ∩ B",
        title: "Intersection: keep only the overlap",
        region: "intersection",
        elements: [3, 4],
        result: "{3, 4}",
        count: 2,
        formula: "A ∩ B = {x ∣ x ∈ A ∧ x ∈ B}\nA ∩ B = {3, 4}",
        explain:
          "Only the lens-shaped region belongs to both circles. Numbers 1, 2, 5 and 6 fail at least one membership test.",
      },
      {
        chip: "A − B",
        title: "Difference: in A, but not in B",
        region: "aonly",
        elements: [1, 2],
        result: "{1, 2}",
        count: 2,
        formula: "A − B = {x ∣ x ∈ A ∧ x ∉ B}\nA − B = {1, 2}",
        explain:
          "Start with all of A, then remove 3 and 4 because they also belong to B. What remains is the purple-only part of the diagram.",
      },
      {
        chip: "(A ∪ B)ᶜ",
        title: "Complement of the union: outside both circles",
        region: "complementUnion",
        elements: [7, 8],
        result: "{7, 8}",
        count: 2,
        formula: "A ∪ B = {1, 2, 3, 4, 5, 6}\n(A ∪ B)ᶜ = U − (A ∪ B) = {7, 8}",
        explain:
          "The blue region is everything left in U after deleting the union. Only 7 and 8 are outside both A and B.",
      },
      {
        chip: "Check",
        title: "Verify the sizes with inclusion–exclusion",
        region: "complementUnion",
        elements: [7, 8],
        result: "(A ∪ B)ᶜ = {7, 8}",
        count: 2,
        formula:
          "|A ∪ B| = |A| + |B| − |A ∩ B|\n= 4 + 4 − 2 = 6\n|(A ∪ B)ᶜ| = |U| − |A ∪ B| = 8 − 6 = 2 ✓",
        explain:
          "Adding |A| and |B| counts the overlap twice, so subtract it once. The complement then contains the remaining 8 − 6 = 2 elements.",
      },
    ],
  },
  q2: {
    tab: "Q2 · Power set",
    given: ["A = {a, b, c}", "A has exactly 3 distinct elements."],
    asked: [
      "(a) How many elements does P(A) have?",
      "(b) List every subset with exactly two elements.",
      "(c) What is |A × A|?",
    ],
    answer:
      "|P(A)| = 2³ = 8. The two-element subsets are {a,b}, {a,c}, {b,c}. |A × A| = 3 · 3 = 9.",
    steps: [
      {
        chip: "Given",
        title: "What a power set contains",
        region: "none",
        subsets: "none",
        product: false,
        formula: "A = {a, b, c}\nP(A) = {S ∣ S ⊆ A}",
        explain:
          "P(A) is the set of all subsets of A. The empty set and A itself both count. For each element of A we make one decision: include it or not.",
      },
      {
        chip: "|P(A)|",
        title: "Every element doubles the number of subsets",
        region: "none",
        subsets: "all",
        product: false,
        result: "8 subsets",
        count: 8,
        formula: "|P(A)| = 2^|A| = 2³ = 8",
        explain:
          "Three independent yes/no choices give 2 × 2 × 2 = 8 bit patterns, and each bit pattern names exactly one subset. All eight are shown on the right.",
      },
      {
        chip: "2-element",
        title: "Choose 2 of the 3 letters",
        region: "none",
        subsets: "pairs",
        product: false,
        result: "{a,b}, {a,c}, {b,c}",
        count: 3,
        formula: "C(3,2) = 3! / (2! · 1!) = 3\n{a,b}, {a,c}, {b,c}",
        explain:
          "Order does not matter inside a set, so {a,b} and {b,a} are the same subset. Only three of the eight subsets have exactly two elements.",
      },
      {
        chip: "A × A",
        title: "Ordered pairs: order now matters",
        region: "none",
        subsets: "none",
        product: true,
        result: "9 ordered pairs",
        count: 9,
        formula: "A × A = {(x,y) ∣ x ∈ A ∧ y ∈ A}\n|A × A| = |A| · |A| = 3 · 3 = 9",
        explain:
          "The first coordinate has 3 choices and the second has 3 choices. Unlike a subset, (a,b) and (b,a) are different ordered pairs.",
      },
      {
        chip: "Answer",
        title: "Three different counts, side by side",
        region: "none",
        subsets: "all",
        product: true,
        result: "|P(A)| = 8, 2-element subsets = 3, |A × A| = 9",
        formula:
          "|P(A)| = 2³ = 8\n2-element subsets = C(3,2) = 3\n|A × A| = 3² = 9",
        explain:
          "Power set counts subsets (unordered); Cartesian product counts ordered pairs. Mixing them up is the most common mistake in this question.",
      },
    ],
  },
  q3: {
    tab: "Q3 · Survey",
    given: [
      "40 students in the class.",
      "25 take Python.",
      "18 take SQL.",
      "8 take both Python and SQL.",
    ],
    asked: [
      "(a) How many take neither subject?",
      "(b) How many take exactly one of the two subjects?",
    ],
    answer: "Neither = 5 students. Exactly one = 27 students.",
    steps: [
      {
        chip: "Given",
        title: "Turn the survey into two overlapping circles",
        region: "none",
        formula:
          "|U| = 40\n|P| = 25, |S| = 18\n|P ∩ S| = 8",
        explain:
          "The 8 students who take both belong to the overlap. They are already counted inside the 25 and inside the 18, which is why adding 25 + 18 counts them twice.",
      },
      {
        chip: "Union",
        title: "Students taking at least one subject",
        region: "union",
        result: "|P ∪ S| = 35",
        count: 35,
        formula:
          "|P ∪ S| = |P| + |S| − |P ∩ S|\n= 25 + 18 − 8 = 35",
        explain:
          "Shade both circles and subtract the double-counted overlap once. So 35 students take Python, SQL, or both.",
      },
      {
        chip: "Exactly one",
        title: "Remove the overlap from each circle",
        region: "exactlyOne",
        result: "Only Python = 17, only SQL = 10, total = 27",
        count: 27,
        formula:
          "(|P| − |P ∩ S|) + (|S| − |P ∩ S|)\n= (25 − 8) + (18 − 8) = 17 + 10 = 27",
        explain:
          "The purple-only region has 25 − 8 = 17 students. The green-only region has 18 − 8 = 10. Together they are the students in exactly one subject.",
      },
      {
        chip: "Neither",
        title: "What remains outside both circles",
        region: "neither",
        result: "Neither = 5",
        count: 5,
        formula:
          "Neither = |U| − |P ∪ S|\n= 40 − 35 = 5",
        explain:
          "The whole class has 40 students and 35 are inside at least one circle. The blue outside region therefore contains 5 students.",
      },
      {
        chip: "Check",
        title: "Add the four disjoint regions",
        region: "all",
        result: "17 + 8 + 10 + 5 = 40",
        count: 40,
        formula:
          "Only Python 17\nBoth 8\nOnly SQL 10\nNeither 5\n17 + 8 + 10 + 5 = 40 ✓",
        explain:
          "Every student belongs to exactly one of the four regions. If the four counts add back to 40, the Venn diagram is consistent with the survey.",
      },
    ],
  },
};

function Q1Venn({ step }) {
  const region = step.region;
  const active = (n) => step.elements.includes(n);

  return (
    <svg viewBox="0 0 360 250" className="w-full max-w-md h-auto">
      <title>Venn diagram for Q1 with U = 1 to 8, A = 1 to 4, B = 3 to 6</title>
      <defs>
        <clipPath id="sq1-clip-b"><circle cx="225" cy="118" r="72" /></clipPath>
        <mask id="sq1-not-b">
          <rect x="0" y="0" width="360" height="250" fill="white" />
          <circle cx="225" cy="118" r="72" fill="black" />
        </mask>
        <mask id="sq1-not-a">
          <rect x="0" y="0" width="360" height="250" fill="white" />
          <circle cx="145" cy="118" r="72" fill="black" />
        </mask>
        <mask id="sq1-not-union">
          <rect x="0" y="0" width="360" height="250" fill="white" />
          <circle cx="145" cy="118" r="72" fill="black" />
          <circle cx="225" cy="118" r="72" fill="black" />
        </mask>
      </defs>

      <rect x="10" y="12" width="340" height="228" rx="14" fill="#0F0A1A" stroke="#F4B942" strokeDasharray="5 4" strokeWidth="1.5" />
      <text x="22" y="34" fill="#F4B942" fontSize="12" fontFamily="Consolas, monospace">U = {"{1, 2, ..., 8}"}</text>

      {region === "complementUnion" && (
        <rect x="10" y="12" width="340" height="228" rx="14" fill={COLOR.out} opacity="0.45" mask="url(#sq1-not-union)" />
      )}
      {region === "union" && (
        <>
          <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.45" />
          <circle cx="225" cy="118" r="72" fill={COLOR.b} opacity="0.45" />
          <circle cx="145" cy="118" r="72" fill={COLOR.both} opacity="0.75" clipPath="url(#sq1-clip-b)" />
        </>
      )}
      {region === "intersection" && (
        <>
          <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.16" />
          <circle cx="225" cy="118" r="72" fill={COLOR.b} opacity="0.16" />
          <circle cx="145" cy="118" r="72" fill={COLOR.both} opacity="0.9" clipPath="url(#sq1-clip-b)" />
        </>
      )}
      {region === "aonly" && (
        <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.72" mask="url(#sq1-not-b)" />
      )}

      <circle cx="145" cy="118" r="72" fill="none" stroke={COLOR.a} strokeWidth="2.5" />
      <circle cx="225" cy="118" r="72" fill="none" stroke={COLOR.b} strokeWidth="2.5" />
      <text x="100" y="62" fill="#E4D9FF" fontSize="15" fontWeight="600">A</text>
      <text x="256" y="62" fill="#E4D9FF" fontSize="15" fontWeight="600">B</text>

      {Object.entries(POS).map(([key, [x, y]]) => {
        const n = Number(key);
        const on = active(n);
        return (
          <g key={key}>
            <circle cx={x} cy={y} r="12" fill={on ? "#F4B942" : "#1A1330"} stroke={on ? "#FDE68A" : "#4B3A7A"} strokeWidth={on ? 2.5 : 1.5} style={{ transition: "fill 250ms ease, stroke 250ms ease" }} />
            <text x={x} y={y + 5} textAnchor="middle" fill={on ? "#1A1330" : "#C9BFE3"} fontSize="13" fontWeight={on ? 700 : 400} fontFamily="Consolas, monospace" style={{ transition: "fill 250ms ease" }}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Q3Venn({ region }) {
  const counts = { aonly: 17, both: 8, bonly: 10, neither: 5 };
  const on = (key) =>
    region === "all" ||
    (region === "union" && key !== "neither") ||
    (region === "exactlyOne" && (key === "aonly" || key === "bonly")) ||
    (region === "neither" && key === "neither");

  const textFill = (key) => (on(key) ? "#F4B942" : "#C9BFE3");

  return (
    <svg viewBox="0 0 360 250" className="w-full max-w-md h-auto">
      <title>Venn diagram for Q3: 40 students, 25 take Python, 18 take SQL, 8 take both</title>
      <defs>
        <clipPath id="sq3-clip-b"><circle cx="225" cy="112" r="75" /></clipPath>
        <mask id="sq3-not-b">
          <rect x="0" y="0" width="360" height="250" fill="white" />
          <circle cx="225" cy="112" r="75" fill="black" />
        </mask>
        <mask id="sq3-not-a">
          <rect x="0" y="0" width="360" height="250" fill="white" />
          <circle cx="145" cy="112" r="75" fill="black" />
        </mask>
        <mask id="sq3-outside">
          <rect x="0" y="0" width="360" height="250" fill="white" />
          <circle cx="145" cy="112" r="75" fill="black" />
          <circle cx="225" cy="112" r="75" fill="black" />
        </mask>
      </defs>

      <rect x="10" y="12" width="340" height="228" rx="14" fill="#0F0A1A" stroke="#F4B942" strokeDasharray="5 4" strokeWidth="1.5" />
      <text x="22" y="34" fill="#F4B942" fontSize="12" fontFamily="Consolas, monospace">U · 40 students</text>

      {(region === "neither" || region === "all") && (
        <rect x="10" y="12" width="340" height="228" rx="14" fill={COLOR.out} opacity="0.42" mask="url(#sq3-outside)" />
      )}
      {(region === "union" || region === "all") && (
        <>
          <circle cx="145" cy="112" r="75" fill={COLOR.a} opacity="0.45" />
          <circle cx="225" cy="112" r="75" fill={COLOR.b} opacity="0.45" />
          <circle cx="145" cy="112" r="75" fill={COLOR.both} opacity="0.75" clipPath="url(#sq3-clip-b)" />
        </>
      )}
      {region === "exactlyOne" && (
        <>
          <circle cx="145" cy="112" r="75" fill={COLOR.a} opacity="0.72" mask="url(#sq3-not-b)" />
          <circle cx="225" cy="112" r="75" fill={COLOR.b} opacity="0.72" mask="url(#sq3-not-a)" />
        </>
      )}

      <circle cx="145" cy="112" r="75" fill="none" stroke={COLOR.a} strokeWidth="2.5" />
      <circle cx="225" cy="112" r="75" fill="none" stroke={COLOR.b} strokeWidth="2.5" />
      <text x="112" y="58" fill="#E4D9FF" fontSize="13" fontWeight="600">A · Python</text>
      <text x="228" y="58" fill="#E4D9FF" fontSize="13" fontWeight="600">B · SQL</text>

      <text x="112" y="118" textAnchor="middle" fill={textFill("aonly")} fontSize="20" fontWeight="700" fontFamily="Consolas, monospace">{counts.aonly}</text>
      <text x="185" y="118" textAnchor="middle" fill={textFill("both")} fontSize="20" fontWeight="700" fontFamily="Consolas, monospace">{counts.both}</text>
      <text x="258" y="118" textAnchor="middle" fill={textFill("bonly")} fontSize="20" fontWeight="700" fontFamily="Consolas, monospace">{counts.bonly}</text>
      <text x="180" y="218" textAnchor="middle" fill={textFill("neither")} fontSize="20" fontWeight="700" fontFamily="Consolas, monospace">{counts.neither}</text>

      <text x="112" y="138" textAnchor="middle" fill="#9C93B3" fontSize="9" fontFamily="Consolas, monospace">only A</text>
      <text x="185" y="138" textAnchor="middle" fill="#9C93B3" fontSize="9" fontFamily="Consolas, monospace">both</text>
      <text x="258" y="138" textAnchor="middle" fill="#9C93B3" fontSize="9" fontFamily="Consolas, monospace">only B</text>
      <text x="180" y="234" textAnchor="middle" fill="#9C93B3" fontSize="9" fontFamily="Consolas, monospace">neither</text>
    </svg>
  );
}

function PowerSetView({ step }) {
  const activeSubsets = step.subsets === "all" ? SUBSETS : step.subsets === "pairs" ? PAIRS : [];
  const productOn = step.product;

  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
        <p className="text-xs font-mono text-[#B48CFF]">P(A) · subsets (unordered)</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {SUBSETS.map((s) => {
            const on = activeSubsets.includes(s);
            return (
              <span key={s} className={`px-2 py-1.5 rounded-lg border font-mono text-xs text-center ${on ? "bg-[#F4B942] text-[#130E20] border-[#FDE68A] font-semibold" : "bg-[#1A1330] text-[#9C93B3] border-[#2A2140]"}`}>
                {s}
              </span>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[#9C93B3]">Each subset is one yes/no pattern.</p>
      </div>

      <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-3">
        <p className="text-xs font-mono text-[#4ADE80]">A × A · ordered pairs</p>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {PRODUCT.map((p) => (
            <span key={p} className={`px-2 py-1.5 rounded-lg border font-mono text-xs text-center ${productOn ? "bg-[#4ADE80] text-[#0F0A1A] border-[#86EFAC] font-semibold" : "bg-[#1A1330] text-[#9C93B3] border-[#2A2140]"}`}>
              {p}
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs text-[#9C93B3]">(a,b) and (b,a) are different here.</p>
      </div>
    </div>
  );
}

function StepPanel({ quiz, step, idx, last }) {
  return (
    <div>
      <p className="text-xs font-mono text-[#9C93B3]">{quiz.tab} · step {idx + 1} of {last + 1}</p>
      <h4 className="mt-1 font-heading text-lg font-semibold text-white">{step.title}</h4>
      <div className="mt-2 rounded-lg bg-[#0F0A1A] border border-[#2A2140] p-3">
        <p className="font-mono text-sm text-[#F4B942] whitespace-pre-wrap break-words">{step.formula}</p>
      </div>
      <p className="mt-2 text-sm text-[#C9BFE3]">{step.explain}</p>
      {step.result && (
        <div className="mt-3 rounded-lg bg-[#1A1330] border border-[#2A2140] px-3 py-2 text-sm">
          <span className="text-xs text-[#9C93B3]">Result: </span>
          <span className="font-mono text-[#E4D9FF] break-words">{step.result}</span>
          {step.count != null && <span className="ml-2 text-xs text-[#4ADE80]">count = {step.count}</span>}
        </div>
      )}
      {quiz.tab.startsWith("Q1") && (
        <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-[#9C93B3]">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.a }} /> A only</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.b }} /> B only</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.both }} /> overlap</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.out }} /> outside both</span>
        </div>
      )}
      {quiz.tab.startsWith("Q3") && (
        <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-[#9C93B3]">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.a }} /> Python only</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.b }} /> SQL only</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.both }} /> both</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.out }} /> neither</span>
        </div>
      )}
      {idx === last && (
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-3">
          <p className="text-xs font-semibold tracking-wide text-[#4ADE80]">ANSWER</p>
          <p className="mt-1 text-sm text-[#E4D9FF]">{quiz.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function SetsQuizLab() {
  const [mode, setMode] = useState("q1");
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const quiz = QUIZ[mode];
  const steps = quiz.steps;
  const last = steps.length - 1;
  const idx = Math.min(i, last);
  const step = steps[idx];

  useEffect(() => {
    if (!playing || i >= last) return undefined;
    const id = setTimeout(() => setI((v) => Math.min(v + 1, last)), 1600);
    return () => clearTimeout(id);
  }, [playing, i, last]);

  const changeMode = (next) => { setMode(next); setI(0); setPlaying(false); };
  const goto = (next) => { setPlaying(false); setI(Math.max(0, Math.min(last, next))); };
  const play = () => {
    if (idx >= last) { setI(0); setPlaying(true); } else { setPlaying((p) => !p); }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <div className="flex rounded-lg border border-[#2A2140] overflow-hidden">
          {Object.entries(QUIZ).map(([key, q]) => (
            <button key={key} onClick={() => changeMode(key)} className={`px-3 py-2 text-xs sm:text-sm ${mode === key ? "bg-[#F4B942] text-[#130E20] font-semibold" : "text-[#9C93B3] hover:text-white"}`}>{q.tab}</button>
          ))}
        </div>
        <button onClick={play} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm">
          {playing && idx < last ? "Pause" : idx >= last ? "Replay" : "Play"}
        </button>
        <button onClick={() => goto(idx - 1)} disabled={idx === 0} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white disabled:opacity-40">Back</button>
        <button onClick={() => goto(idx + 1)} disabled={idx >= last} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white disabled:opacity-40">Next</button>
        <button onClick={() => goto(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3] self-center">step {idx + 1} of {steps.length}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {steps.map((s, n) => (
          <button
            key={s.chip + n}
            onClick={() => goto(n)}
            className={`px-2.5 py-1 rounded-full text-xs font-mono border transition ${n === idx ? "bg-[#F4B942] text-[#130E20] border-transparent font-semibold" : n < idx ? "border-[#4ADE80]/50 text-[#4ADE80]" : "border-[#2A2140] text-[#9C93B3] hover:text-white"}`}
          >
            {s.chip}
          </button>
        ))}
      </div>

      <div className="mt-3 grid sm:grid-cols-2 gap-2">
        <div className="rounded-lg bg-[#130E20] border border-[#7C3AED]/40 p-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#B48CFF]">GIVEN</p>
          <div className="mt-1 space-y-1 text-sm text-[#E4D9FF]">{quiz.given.map((line) => <p key={line}>{line}</p>)}</div>
        </div>
        <div className="rounded-lg bg-[#130E20] border border-[#F4B942]/40 p-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#F4B942]">ASKED</p>
          <div className="mt-1 space-y-1 text-sm text-[#E4D9FF]">{quiz.asked.map((line) => <p key={line}>{line}</p>)}</div>
        </div>
      </div>

      {mode === "q2" ? (
        <>
          <div className="mt-4"><PowerSetView step={step} /></div>
          <div className="mt-4 rounded-xl bg-[#130E20] border border-[#211934] p-4">
            <StepPanel quiz={quiz} step={step} idx={idx} last={last} />
          </div>
        </>
      ) : (
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-start">
          <div className="rounded-xl bg-[#130E20] border border-[#211934] p-3">
            {mode === "q3" ? <Q3Venn region={step.region} /> : <Q1Venn step={step} />}
          </div>
          <StepPanel quiz={quiz} step={step} idx={idx} last={last} />
        </div>
      )}
    </div>
  );
}

