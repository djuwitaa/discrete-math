import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function Sieve() {
  const PRIMES = [2, 3, 5, 7];
  const [step, setStep] = useState(0);
  const circled = new Set(PRIMES.slice(0, step));
  const crossed = new Set();
  PRIMES.slice(0, step).forEach((p) => {
    for (let m = p * 2; m <= 100; m += p) crossed.add(m);
  });
  const isPrime = (n) => {
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return n > 1;
  };
  const done = step >= PRIMES.length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setStep(Math.min(PRIMES.length, step + 1))} disabled={done} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">
          {done ? "All sweeps done" : `Circle ${PRIMES[step]}, cross its multiples`}
        </button>
        <button onClick={() => setStep(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-sm text-[#9C93B3]">step {step} of 4</span>
      </div>
      <div className="mt-3 grid grid-cols-10 gap-0.5">
        {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => {
          let cls = "bg-[#130E20] text-[#E4D9FF]";
          if (n === 1) cls = "bg-[#0F0A1A] text-[#5B5470]";
          else if (circled.has(n)) cls = "bg-[#7C3AED] text-white font-semibold";
          else if (crossed.has(n)) cls = "bg-[#0F0A1A] text-[#5B5470] line-through";
          else if (done && isPrime(n)) cls = "bg-[#173626] text-[#4ADE80] font-semibold";
          return <div key={n} className={`aspect-square flex items-center justify-center rounded-sm font-mono text-[11px] sm:text-xs ${cls}`}>{n}</div>;
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
        <span className="px-2 py-1 rounded bg-[#7C3AED] text-white">circled prime</span>
        <span className="px-2 py-1 rounded bg-[#173626] text-[#4ADE80]">remaining prime</span>
        <span className="px-2 py-1 rounded bg-[#0F0A1A] text-[#5B5470] line-through">crossed out</span>
      </div>
      {done && (
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Result: <span className="font-mono text-[#F4B942]">25 primes up to 100</span>: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. Why stop at 7? 11² = 121 &gt; 100.
        </p>
      )}
    </div>
  );
}

export default function DivisibilitySection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="Divisibility and primes">
        What structure do integers have?
      </PageHeader>

      <Panel>
        <SectionTitle title="What divisibility means">
          <span className="font-mono text-[#F4B942]">a | b</span> means b = a·c for some integer c (a ≠ 0). Read it: "a divides b".
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">a is a factor of b</p><p className="mt-1 text-[#C9BFE3]">Example: 3 is a divisor of 12.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">b is a multiple of a</p><p className="mt-1 text-[#C9BFE3]">Example: 12 is a multiple of 3.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">a ∤ b means no such c</p><p className="mt-1 text-[#C9BFE3]">Example: 7 = 3c has no integer solution.</p></div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">3 | 7? No. 3 | 12? Yes, 12 = 3·4. Zero remainder, and 1 divides every integer.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Division with remainder: a = dq + r">
          <span className="font-mono text-[#F4B942]">a = d·q + r,  0 ≤ r &lt; d</span>
        </SectionTitle>
        <DataTable
          rows={[
            ["a (dividend)", "d (divisor)", "q = a div d", "r = a mod d"],
            ["101", "11", "9", "2"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">Example: 101 = 11·9 + 2. Nine blocks of size d = 11, then a remainder of 2.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Basic properties of divisibility" />
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">(i) Sums</p><p className="mt-1 font-mono text-[#F4B942]">a | b and a | c ⇒ a | (b + c)</p><p className="mt-1 text-[#C9BFE3]">3 | 6 and 3 | 9, so 3 | 15.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">(ii) Multiples</p><p className="mt-1 font-mono text-[#F4B942]">a | b ⇒ a | bc</p><p className="mt-1 text-[#C9BFE3]">3 | 6, so 3 | 6·5 = 30.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">(iii) Transitivity</p><p className="mt-1 font-mono text-[#F4B942]">a | b and b | c ⇒ a | c</p><p className="mt-1 text-[#C9BFE3]">3 | 12 and 12 | 36, so 3 | 36.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Factors">A factor divides a number exactly, leaving no remainder.</SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Factors of 12: <span className="font-mono text-[#F4B942]">{"{1, 2, 3, 4, 6, 12}"}</span>. Factors of 7: <span className="font-mono text-[#F4B942]">{"{1, 7}"}</span>.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Square-root trick: check divisors up to √n, because factors come in pairs. For 33: √33 ≈ 5.74, so check 1 to 5. Divisors: 1, 3, 11, 33.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Primes: the atoms of the integers">
          A prime is a positive integer greater than 1 with exactly 2 positive factors: 1 and itself.
        </SectionTitle>
        <ul className="mt-3 text-sm text-[#C9BFE3] list-disc pl-5 space-y-1">
          <li>2 is the smallest prime and the only even prime.</li>
          <li>1 is not prime: it has only one factor.</li>
          <li>There are infinitely many primes (Euclid).</li>
        </ul>
        <div className="mt-4 rounded-lg bg-[#0F0A1A] border border-[#211934] p-4">
          <p className="text-sm font-semibold text-[#B48CFF]">Sieve of Eratosthenes</p>
          <p className="mt-1 text-sm text-[#C9BFE3]">Circle a prime, then cross out its multiples. Watch the composites fall away.</p>
          <div className="mt-3"><Sieve /></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Factor tree: split until everything is prime" />
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>360 = 2 × 180 = 2 × 2 × 90 = 2 × 2 × 2 × 45 = 2 × 2 × 2 × 3 × 15 = 2 × 2 × 2 × 3 × 3 × 5</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Prime factorization: <span className="font-mono text-[#F4B942]">360 = 2³ · 3² · 5</span>. A different tree gives the same leaves: 360 = 18 × 20 = (2·3·3) × (2·2·5). Always three 2s, two 3s, one 5.</p>
      </Panel>
    </div>
  );
}

