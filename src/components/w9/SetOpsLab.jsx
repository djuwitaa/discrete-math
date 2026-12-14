import { useEffect, useState } from "react";

// Same sets as Practice Q1, so the picture and the arithmetic always agree.
const A_SET = [1, 2, 3, 4];
const B_SET = [3, 4, 5, 6];
const U_SET = [1, 2, 3, 4, 5, 6, 7, 8];

const COLOR = { a: "#7C3AED", b: "#4ADE80", both: "#F4B942", out: "#38BDF8" };

// Where each student ID is drawn: A-only, overlap, B-only, outside.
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

const Q1_STEPS = [
  {
    chip: "Given",
    title: "Read the two rosters",
    region: "none",
    elements: [],
    formula: "U = {1, 2, 3, 4, 5, 6, 7, 8}\nA = {1, 2, 3, 4}\nB = {3, 4, 5, 6}",
    explain: "Each number is one student. A is the morning study group, B is the evening study group. Every question below is answered from these three lists only.",
  },
  {
    chip: "A ∪ B",
    title: "Union: everyone in at least one group",
    region: "union",
    elements: [1, 2, 3, 4, 5, 6],
    result: "{1, 2, 3, 4, 5, 6}",
    count: 6,
    formula: "A ∪ B = {x ∣ x ∈ A ∨ x ∈ B}\nA ∪ B = {1, 2, 3, 4, 5, 6}",
    explain: "Shade everything inside A or inside B. Students 3 and 4 lie in both circles but appear only once in the set.",
  },
  {
    chip: "A ∩ B",
    title: "Intersection: the overlap only",
    region: "intersection",
    elements: [3, 4],
    result: "{3, 4}",
    count: 2,
    formula: "A ∩ B = {x ∣ x ∈ A ∧ x ∈ B}\nA ∩ B = {3, 4}",
    explain: "Keep only the lens-shaped area inside both circles. These are the students who attend both groups.",
  },
  {
    chip: "A − B",
    title: "Difference: in A, out of B",
    region: "aonly",
    elements: [1, 2],
    result: "{1, 2}",
    count: 2,
    formula: "A − B = {x ∣ x ∈ A ∧ x ∉ B}\nA − B = {1, 2}",
    explain: "Start inside A and delete everything that is also inside B. The dashed B circle is there to remind you what was removed.",
  },
  {
    chip: "B − A",
    title: "Difference the other way",
    region: "bonly",
    elements: [5, 6],
    result: "{5, 6}",
    count: 2,
    formula: "B − A = {x ∣ x ∈ B ∧ x ∉ A}\nB − A = {5, 6}",
    explain: "The same rule with the roles swapped. A − B and B − A have the same size here, but they are different sets, so difference is not commutative.",
  },
  {
    chip: "Aᶜ",
    title: "Complement: everything outside A",
    region: "complement",
    elements: [5, 6, 7, 8],
    result: "{5, 6, 7, 8}",
    count: 4,
    formula: "Aᶜ = U − A = {x ∈ U ∣ x ∉ A}\nAᶜ = {5, 6, 7, 8}",
    explain: "The blue area covers all of U that is not inside A. Notice that 5 and 6 are outside A even though they sit inside B.",
  },
  {
    chip: "A ⊕ B",
    title: "Exactly one group (symmetric difference)",
    region: "symmetric",
    elements: [1, 2, 5, 6],
    result: "{1, 2, 5, 6}",
    count: 4,
    formula: "A ⊕ B = (A − B) ∪ (B − A)\n= {1, 2} ∪ {5, 6} = {1, 2, 5, 6}",
    explain: "Purple-only plus green-only, with the gold overlap removed: these students attend exactly one of the two groups.",
  },
  {
    chip: "Check",
    title: "Inclusion–exclusion verifies the union",
    region: "union",
    elements: [1, 2, 3, 4, 5, 6],
    result: "{1, 2, 3, 4, 5, 6}",
    count: 6,
    formula: "|A ∪ B| = |A| + |B| − |A ∩ B|\n= 4 + 4 − 2 = 6 ✓",
    explain: "Adding the two sizes counts students 3 and 4 twice, so subtract the overlap once. The result matches the six elements in the shaded union.",
  },
];

const Q2_STEPS = [
  {
    chip: "Start",
    title: "What we want to prove",
    region: "splitA",
    elements: [1, 2, 3, 4],
    result: "(A − B) ∪ (A ∩ B)",
    formula: "Prove: (A − B) ∪ (A ∩ B) = A",
    explain: "The left side splits A into two disjoint pieces: the purple part of A outside B and the gold part of A inside B. Together they should rebuild the whole circle A.",
  },
  {
    chip: "Step 1",
    title: "Rewrite the difference as an intersection",
    region: "splitA",
    elements: [1, 2, 3, 4],
    result: "A ∩ Bᶜ  plus  A ∩ B",
    formula: "(A − B) ∪ (A ∩ B)\n= (A ∩ Bᶜ) ∪ (A ∩ B)",
    explain: "Difference law: x ∈ A − B means x ∈ A and x ∉ B, which is exactly x ∈ A ∩ Bᶜ. The shading does not change because the set did not change.",
  },
  {
    chip: "Step 2",
    title: "Factor out the common set A",
    region: "splitA",
    elements: [1, 2, 3, 4],
    result: "A ∩ (Bᶜ ∪ B)",
    formula: "(A ∩ Bᶜ) ∪ (A ∩ B)\n= A ∩ (Bᶜ ∪ B)",
    explain: "Distributive law, the set version of ab + ac = a(b + c). Both pieces share the factor A, so it comes out in front.",
  },
  {
    chip: "Step 3",
    title: "A set and its complement fill the universe",
    region: "allA",
    elements: [1, 2, 3, 4],
    result: "A ∩ U",
    formula: "Bᶜ ∪ B = U\nA ∩ (Bᶜ ∪ B) = A ∩ U",
    explain: "Every element of U is either in B or not in B, so B and Bᶜ together cover the whole rectangle. Now the whole A circle is shaded.",
  },
  {
    chip: "Step 4",
    title: "Finish with the identity law",
    region: "allA",
    elements: [1, 2, 3, 4],
    result: "A",
    formula: "A ∩ U = A\n∴ (A − B) ∪ (A ∩ B) = A ∎",
    explain: "Intersecting with the universe changes nothing. The two pieces together are exactly the circle A, which completes the proof.",
  },
];

function SetChips({ values }) {
  return (
    <p className="font-mono text-xs leading-5">
      {values.map((n) => (
        <span key={n} className="inline-block mr-1 px-1.5 rounded bg-[#1A1330] border border-[#2A2140] text-[#C9BFE3]">{n}</span>
      ))}
    </p>
  );
}

export default function SetOpsLab() {
  const [mode, setMode] = useState("q1");
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = mode === "q1" ? Q1_STEPS : Q2_STEPS;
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
          {[["q1", "Q1 · Numbers"], ["q2", "Q2 · Proof"]].map(([key, label]) => (
            <button key={key} onClick={() => changeMode(key)} className={`px-4 py-2 text-sm ${mode === key ? "bg-[#F4B942] text-[#130E20] font-semibold" : "text-[#9C93B3] hover:text-white"}`}>{label}</button>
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

      <div className="mt-3 grid sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg bg-[#0F0A1A] border border-[#7C3AED]/50 p-2">
          <p className="font-semibold text-[#B48CFF]">A · morning group</p>
          <SetChips values={A_SET} />
        </div>
        <div className="rounded-lg bg-[#0F0A1A] border border-[#4ADE80]/40 p-2">
          <p className="font-semibold text-[#4ADE80]">B · evening group</p>
          <SetChips values={B_SET} />
        </div>
        <div className="rounded-lg bg-[#0F0A1A] border border-[#F4B942]/40 p-2">
          <p className="font-semibold text-[#F4B942]">U · all eight students</p>
          <SetChips values={U_SET} />
        </div>
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-4 items-start">
        <svg viewBox="0 0 360 250" className="w-full max-w-md h-auto">
          <title>Venn diagram of A and B inside the universe U</title>
          <defs>
            <clipPath id="w9-clip-b"><circle cx="225" cy="118" r="72" /></clipPath>
            <mask id="w9-mask-not-b">
              <rect x="0" y="0" width="360" height="250" fill="white" />
              <circle cx="225" cy="118" r="72" fill="black" />
            </mask>
            <mask id="w9-mask-not-a">
              <rect x="0" y="0" width="360" height="250" fill="white" />
              <circle cx="145" cy="118" r="72" fill="black" />
            </mask>
          </defs>

          <rect x="10" y="12" width="340" height="228" rx="14" fill="#0F0A1A" stroke="#F4B942" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="22" y="34" fill="#F4B942" fontSize="12" fontFamily="Consolas, monospace">U = {"{1, 2, ..., 8}"}</text>

          {step.region === "union" && (
            <>
              <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.45" />
              <circle cx="225" cy="118" r="72" fill={COLOR.b} opacity="0.45" />
              <circle cx="145" cy="118" r="72" fill={COLOR.both} opacity="0.75" clipPath="url(#w9-clip-b)" />
            </>
          )}
          {step.region === "intersection" && (
            <>
              <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.18" />
              <circle cx="225" cy="118" r="72" fill={COLOR.b} opacity="0.18" />
              <circle cx="145" cy="118" r="72" fill={COLOR.both} opacity="0.9" clipPath="url(#w9-clip-b)" />
            </>
          )}
          {step.region === "aonly" && (
            <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.7" mask="url(#w9-mask-not-b)" />
          )}
          {step.region === "bonly" && (
            <circle cx="225" cy="118" r="72" fill={COLOR.b} opacity="0.7" mask="url(#w9-mask-not-a)" />
          )}
          {step.region === "complement" && (
            <rect x="10" y="12" width="340" height="228" rx="14" fill={COLOR.out} opacity="0.42" mask="url(#w9-mask-not-a)" />
          )}
          {step.region === "splitA" && (
            <>
              <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.7" mask="url(#w9-mask-not-b)" />
              <circle cx="145" cy="118" r="72" fill={COLOR.both} opacity="0.9" clipPath="url(#w9-clip-b)" />
            </>
          )}
          {step.region === "symmetric" && (
            <>
              <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.7" mask="url(#w9-mask-not-b)" />
              <circle cx="225" cy="118" r="72" fill={COLOR.b} opacity="0.7" mask="url(#w9-mask-not-a)" />
            </>
          )}
          {step.region === "allA" && (
            <circle cx="145" cy="118" r="72" fill={COLOR.a} opacity="0.6" />
          )}

          <circle cx="145" cy="118" r="72" fill="none" stroke={COLOR.a} strokeWidth="2.5" strokeDasharray={step.region === "bonly" ? "6 4" : undefined} />
          <circle cx="225" cy="118" r="72" fill="none" stroke={COLOR.b} strokeWidth="2.5" strokeDasharray={step.region === "aonly" ? "6 4" : undefined} />
          <text x="103" y="64" fill="#E4D9FF" fontSize="15" fontWeight="600">A</text>
          <text x="259" y="64" fill="#E4D9FF" fontSize="15" fontWeight="600">B</text>

          {Object.entries(POS).map(([key, [x, y]]) => {
            const n = Number(key);
            const active = step.elements.includes(n);
            return (
              <g key={key}>
                <circle cx={x} cy={y} r="12" fill={active ? "#F4B942" : "#1A1330"} stroke={active ? "#FDE68A" : "#4B3A7A"} strokeWidth={active ? 2.5 : 1.5} style={{ transition: "fill 250ms ease, stroke 250ms ease" }} />
                <text x={x} y={y + 5} textAnchor="middle" fill={active ? "#1A1330" : "#C9BFE3"} fontSize="13" fontWeight={active ? 700 : 400} fontFamily="Consolas, monospace" style={{ transition: "fill 250ms ease" }}>{n}</text>
              </g>
            );
          })}
        </svg>

        <div>
          <p className="text-xs font-mono text-[#9C93B3]">{mode === "q1" ? "Q1 · numbers" : "Q2 · named identities"}</p>
          <h4 className="mt-1 font-heading text-lg font-semibold text-white">{step.title}</h4>
          <div className="mt-2 rounded-lg bg-[#0F0A1A] border border-[#2A2140] p-3">
            <p className="font-mono text-sm text-[#F4B942] whitespace-pre-wrap break-words">{step.formula}</p>
          </div>
          <p className="mt-2 text-sm text-[#C9BFE3]">{step.explain}</p>
          {step.result && (
            <div className="mt-3 rounded-lg bg-[#1A1330] border border-[#2A2140] px-3 py-2 text-sm">
              <span className="text-xs text-[#9C93B3]">Shaded: </span>
              <span className="font-mono text-[#E4D9FF] break-words">{step.result}</span>
              {step.count != null && <span className="ml-2 text-xs text-[#4ADE80]">|·| = {step.count}</span>}
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-[#9C93B3]">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.a }} /> A only</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.b }} /> B only</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.both }} /> overlap</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: COLOR.out }} /> outside A</span>
          </div>
        </div>
      </div>
    </div>
  );
}

