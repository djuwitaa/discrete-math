import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function ModGrid() {
  const nums = Array.from({ length: 25 }, (_, i) => i);
  return (
    <div>
      <div className="grid grid-cols-5 gap-1 font-mono text-base">
        {nums.map((n) => {
          const hot = n === 17 || n === 2;
          const col = n % 5 === 2;
          return (
            <div key={n} className={`rounded p-2 text-center ${hot ? "bg-[#F4B942] text-[#0A0714] font-bold" : col ? "bg-[#3B2F5C] text-[#E4D9FF]" : "bg-[#130E20] text-[#9C93B3]"}`}>
              {n}
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-[#9C93B3] font-mono">Gold: 17 and 2. They share column r = 2, so 17 ≡ 2 (mod 5).</p>
    </div>
  );
}

export default function ModularSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="Modular arithmetic">
        Arithmetic of remainders.
      </PageHeader>

      <Panel>
        <SectionTitle title="What is modular arithmetic?">
          Modular arithmetic focuses on the remainders after division, not the whole number.
        </SectionTitle>
        <p className="mt-3 font-mono text-lg text-[#F4B942]">17 mod 5 = 2</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Read it as "17 mod 5 equals 2". It means: when 17 is divided by 5, the remainder is 2.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Mod 5 wraps the integers into 5 columns">
          Each row is one full lap. Going down a column adds 5.
        </SectionTitle>
        <div className="mt-3"><ModGrid /></div>
        <p className="mt-3 text-sm text-[#C9BFE3]">The clock: 14:00 → 2:00, because 14 mod 12 = 2. A 12-hour clock is arithmetic mod 12.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Congruence">
          <span className="font-mono text-[#F4B942]">a ≡ b (mod m) ⟺ m | (a − b)</span>
        </SectionTitle>
        <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">A relation on the integers</p>
            <p className="mt-1 font-mono text-[#F4B942]">a ≡ b (mod m)</p>
            <p className="mt-1 text-[#C9BFE3]">Compares two integers: true or false.</p>
          </div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
            <p className="font-semibold text-[#B48CFF]">A function on the integers</p>
            <p className="mt-1 font-mono text-[#F4B942]">a mod m = b</p>
            <p className="mt-1 text-[#C9BFE3]">Returns the remainder in {"{0, 1, …, m − 1}"}.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Theorem: a ≡ b (mod m) iff a mod m = b mod m. Congruent integers have the same remainder. Also, a ≡ b (mod m) iff a = b + km for some integer k.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Checks: 17 ≡ 2 (mod 5) ✓, 15 ≡ 3 (mod 12) ✓, 23 ≡ 11 (mod 12) ✓, 33 ≡ 3 (mod 10) ✓.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Clock arithmetic">
          What time is it 50 hours from now, if it is 15:00?
        </SectionTitle>
        <p className="mt-3 font-mono text-base text-[#F4B942]">(15 + 50) mod 24 = 65 mod 24 = 17</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">65 = 2·24 + 17, so 65 mod 24 = 17. Answer: 17:00, two days later. Modular arithmetic keeps only the remainder.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Calculating inside a modulus" />
        <div className="mt-3 space-y-2 font-mono text-base text-[#F4B942]">
          <p>(a + b) mod n = ((a mod n) + (b mod n)) mod n</p>
          <p>(a − b) mod n = ((a mod n) − (b mod n)) mod n</p>
          <p>(a × b) mod n = ((a mod n) × (b mod n)) mod n</p>
        </div>
        <p className="mt-3 text-sm text-[#C9BFE3]">Why it works: write a = nq₁ + r₁ and b = nq₂ + r₂. Then ab = n(nq₁q₂ + q₁r₂ + q₂r₁) + r₁r₂, so ab and r₁r₂ differ by a multiple of n.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Why we bother: this simple model powers scheduling, periodic tasks, process synchronization and interval setup in systems.</p>
      </Panel>
    </div>
  );
}
