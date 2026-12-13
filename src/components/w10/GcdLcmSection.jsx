import { useState } from "react";
import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function Euclid() {
  const steps = [
    { a: 1005, b: 105, q: 9, r: 60 },
    { a: 105, b: 60, q: 1, r: 45 },
    { a: 60, b: 45, q: 1, r: 15 },
    { a: 45, b: 15, q: 3, r: 0 },
  ];
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setI(Math.min(steps.length, i + 1))} disabled={i >= steps.length} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">Next step</button>
        <button onClick={() => setI(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-sm text-[#9C93B3] self-center">step {i} of {steps.length}</span>
      </div>
      <div className="mt-3 overflow-x-auto rounded-lg border border-[#211934]">
        <table className="w-full font-mono text-sm text-center border-collapse">
          <thead className="bg-[#1A1330] text-[#F4B942]">
            <tr>
              <th className="p-2">Step</th>
              <th className="p-2">a = b × q + r</th>
              <th className="p-2">q</th>
              <th className="p-2">a</th>
              <th className="p-2">b</th>
              <th className="p-2">r</th>
            </tr>
          </thead>
          <tbody>
            {steps.slice(0, i).map((s, k) => (
              <tr key={k} className="border-t border-[#2A2140]">
                <td className="p-2 text-[#B48CFF]">{k + 1}</td>
                <td className={`p-2 whitespace-nowrap ${s.r === 0 ? "text-[#4ADE80]" : "text-[#F4B942]"}`}>{s.a} = {s.b} × {s.q} + {s.r}</td>
                <td className="p-2 text-[#C9BFE3]">{s.q}</td>
                <td className="p-2 text-[#C9BFE3]">{s.a}</td>
                <td className="p-2 text-[#C9BFE3]">{s.b}</td>
                <td className={`p-2 ${s.r === 0 ? "text-[#4ADE80]" : "text-[#F87171]"}`}>{s.r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-[#9C93B3] font-mono">We repeatedly apply a = b × q + r, then shift a ← b and b ← r, until r = 0.</p>
      {i >= steps.length && <p className="mt-2 text-sm text-[#4ADE80]">The last nonzero remainder is the gcd: gcd(1005, 105) = 15.</p>}
    </div>
  );
}

function SharedTokens() {
  const render = (factors, gold) => factors.map((f, i) => (
    <span key={i} className={`w-8 h-8 flex items-center justify-center rounded ${gold.includes(i) ? "bg-[#F4B942] text-[#0A0714] font-bold" : "bg-[#130E20] text-[#9C93B3]"}`}>{f}</span>
  ));
  return (
    <div className="grid sm:grid-cols-2 gap-3 font-mono">
      <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
        <p className="text-xs text-[#9C93B3] mb-1">48 = 2⁴ · 3</p>
        <div className="flex flex-wrap gap-1">{render(["2", "2", "2", "2", "3"], [0, 4])}</div>
      </div>
      <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
        <p className="text-xs text-[#9C93B3] mb-1">18 = 2 · 3²</p>
        <div className="flex flex-wrap gap-1">{render(["2", "3", "3"], [0, 1])}</div>
      </div>
      <p className="sm:col-span-2 font-mono text-base text-[#F4B942]">shared primes (gold): 2 and 3 → gcd(48, 18) = 6</p>
    </div>
  );
}

function FactorTree({ n }) {
  const factor = (x) => {
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return d;
    return x;
  };
  const build = (x) => {
    const d = factor(x);
    return d === x ? { v: x, kids: [] } : { v: x, kids: [build(d), build(x / d)] };
  };
  const root = build(n);
  const nodes = [];
  const edges = [];
  let leaf = 0;
  let maxDepth = 0;
  const walk = (node, depth) => {
    maxDepth = Math.max(maxDepth, depth);
    let x;
    if (node.kids.length === 0) { x = leaf * 46 + 26; leaf += 1; }
    else { const xs = node.kids.map((k) => walk(k, depth + 1)); x = (xs[0] + xs[xs.length - 1]) / 2; }
    node.x = x; node.y = depth * 50 + 24;
    nodes.push(node);
    node.kids.forEach((k) => edges.push({ a: node, b: k }));
    return x;
  };
  walk(root, 0);
  const width = Math.max(leaf * 46, 100);
  const height = (maxDepth + 1) * 50 + 10;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {edges.map((e, i) => <line key={i} x1={e.a.x} y1={e.a.y + 15} x2={e.b.x} y2={e.b.y - 15} stroke="#7C3AED" strokeWidth="2" />)}
      {nodes.map((nd, i) => (
        <g key={i}>
          <circle cx={nd.x} cy={nd.y} r="15" fill={nd.kids.length === 0 ? "#173626" : "#1A1330"} stroke={nd.kids.length === 0 ? "#4ADE80" : "#F4B942"} strokeWidth="2" />
          <text x={nd.x} y={nd.y + 4} textAnchor="middle" fill="#E4D9FF" fontSize="11" fontFamily="Consolas, monospace">{nd.v}</text>
        </g>
      ))}
    </svg>
  );
}

export default function GcdLcmSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="GCD and LCM">
        Greatest common divisor and least common multiple.
      </PageHeader>

      <Panel>
        <SectionTitle title="Common divisor">
          An integer d is a common divisor of a and b if d | a and d | b simultaneously.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>Divisors(12) = {"{1, 2, 3, 4, 6, 12}"}</p>
          <p>Divisors(33) = {"{1, 3, 11, 33}"}</p>
          <p className="text-[#4ADE80]">Common = {"{1, 3}"}</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Every pair of nonzero integers shares at least one positive common divisor: 1.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Greatest common divisor">
          d = gcd(a, b) is the largest positive integer that divides both a and b.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">GCD via prime factorization: take the lowest power of each shared prime.</p>
        <div className="mt-3"><SharedTokens /></div>
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">Factor tree of 48 (green = prime)</p><FactorTree n={48} /></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="text-xs text-[#9C93B3] mb-1">Factor tree of 18 (green = prime)</p><FactorTree n={18} /></div>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">gcd = 1 means no shared primes: coprime. Examples: gcd(12, 33) = 3, and gcd(25, 150) = 25 (since 25 | 150).</p>
      </Panel>

      <Panel>
        <SectionTitle title="Least common multiple">
          m = lcm(a, b) is the smallest positive integer divisible by both a and b.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Multiples of 12: 12, 24, 36, 48, … Multiples of 18: 18, 36, 54, … The first in both lists is 36, so lcm(12, 18) = 36.</p>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>48 = 2⁴ · 3</p>
          <p>18 = 2 · 3²</p>
          <p className="text-[#4ADE80]">lcm(48, 18) = 2⁴ · 3² = 144</p>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Why gcd × lcm = a × b">
          In a × b the shared primes appear twice; in lcm they appear once. So lcm = a × b ÷ gcd.
        </SectionTitle>
        <p className="mt-3 font-mono text-base text-[#F4B942]">6 × 144 = 864 = 48 × 18</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Real life: two buses leaving every 12 and 18 minutes meet again every lcm(12, 18) = 36 minutes.</p>
      </Panel>

      <Panel>
        <SectionTitle title="The Euclidean algorithm">
          gcd(a, b) = gcd(b, a mod b). Repeatedly divide until the remainder is 0; the last nonzero remainder is the gcd.
        </SectionTitle>
        <p className="mt-2 text-sm text-[#C9BFE3]">Why it works: any divisor of a and b also divides r = a − bq, so the common divisors never change. Since 0 ≤ r &lt; b, the numbers shrink every step.</p>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4">
          <p className="text-sm font-semibold text-[#B48CFF]">Compute gcd(1005, 105) step by step</p>
          <div className="mt-3"><Euclid /></div>
        </div>
      </Panel>
    </div>
  );
}
