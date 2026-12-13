import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader, CheatKey } from "../shared/Proof";

function StarsBars() {
  const rows = [
    ["★ ★ | ★ | ★ ★", "(2, 1, 2): A gets 2, B gets 1, C gets 2"],
    ["★ ★ ★ ★ ★ | |", "(5, 0, 0): A gets all 5"],
    ["| ★ ★ ★ | ★ ★", "(0, 3, 2): A gets none"],
  ];
  return (
    <div className="space-y-2">
      {rows.map(([bar, label]) => (
        <div key={label} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
          <p className="font-mono text-lg text-[#F4B942]">{bar}</p>
          <p className="text-xs text-[#9C93B3]">{label}</p>
        </div>
      ))}
    </div>
  );
}

export default function CountingSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING" title="Advanced counting">
        How do we count the hard cases?
      </PageHeader>

      <Panel>
        <SectionTitle title="What is counting in discrete math?">
          Counting (combinatorics) answers "how many?" with a formula, without writing out every case.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          8-character passwords (letters + digits, 62 symbols): 62⁸ = 218,340,105,584,896. At 1 million guesses per second, listing them all takes about 7 years.
        </p>
      </Panel>

      <Panel>
        <SectionTitle title="Pigeonhole vs the counting rules" />
        <DataTable
          rows={[
            ["", "Counting rules", "Pigeonhole principle"],
            ["Question", "How many ways are there?", "Must something happen? At least how many in one box?"],
            ["Answer is", "An exact number", "A guarantee: a lower bound"],
            ["Main tool", "m + n, m × n, P(n, r), C(n, r)", "⌈N / k⌉"],
            ["Example", "5 runners, 3 medals: 60 podiums", "13 people: two share a birth month"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">Counting rules say "exactly how many?". Pigeonhole says "is it guaranteed, and at least how many?".</p>
      </Panel>

      <Panel>
        <SectionTitle title="What makes counting advanced?">
          Basic rules assume distinct items, no repeats, no overlapping groups. Real problems break these.
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          {[
            ["Repeats allowed", "A PIN can be 1111", "n^r"],
            ["Identical items", "Letters of BANANA", "n! / (a! b! …)"],
            ["Sharing identical items", "Cookies for 3 kids", "Stars and bars"],
            ["Count builds on smaller", "Bit strings, step by step", "Recurrence"],
            ["Overlapping groups", "Multiples of 3 or 5", "Inclusion-exclusion"],
          ].map(([t, d, f]) => (
            <div key={t} className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">{t}</p><p className="mt-1 text-[#C9BFE3]">{d}</p><p className="mt-1 font-mono text-[#F4B942]">{f}</p></div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Repetition allowed: n choices, r times">
          <span className="font-mono text-[#F4B942]">n^r = n × n × … × n</span>
        </SectionTitle>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">A byte: 8 bits, each 0 or 1</p><p className="mt-1 font-mono text-[#F4B942]">2⁸ = 256 possible bytes</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">4-digit PIN</p><p className="mt-1 font-mono text-[#F4B942]">repeats: 10⁴ = 10,000<br />no repeats: 10·9·8·7 = 5,040</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Arranging letters when some repeat">
          How many different words from BANANA? B ×1, A ×3, N ×2.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Pretend all 6 differ: 6! = 720. But swapping the A's (3! ways) or N's (2! ways) changes nothing, so divide the over-count away:</p>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">6! / (3! · 2! · 1!) = 720 / 12 = 60</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Sanity check with AAB: 3! / 2! = 3, and the words are AAB, ABA, BAA.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Stars and bars: share identical items">
          Share 5 identical cookies among 3 kids (A, B, C). A kid may get none. A ★ is a cookie, | is a divider.
        </SectionTitle>
        <div className="mt-4 grid md:grid-cols-2 gap-4 items-center">
          <StarsBars />
          <div className="text-sm text-[#C9BFE3] space-y-2">
            <p>2 dividers split the row into 3 kids' groups. Counting sharings = counting rows of 5 stars and 2 bars.</p>
            <p>Total positions: 5 + 2 = 7. Pick which 2 are bars: C(7, 2) = 21.</p>
            <p className="font-mono text-[#F4B942]">n items, k people → C(n + k − 1, k − 1)</p>
            <p>Each kid gets at least one: hand out 3 cookies first, then share the 2 left freely: C(4, 2) = 6.</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Four ways to pick 3 scoops from 5 flavors" />
        <DataTable
          rows={[
            ["", "Repeats NOT allowed", "Repeats allowed"],
            ["ORDER matters", "P(n, r): 5 × 4 × 3 = 60", "n^r: 5³ = 125"],
            ["ORDER does NOT matter", "C(5, 3) = 10", "C(n + r − 1, r) = C(7, 3) = 35"],
          ]}
        />
      </Panel>

      <Panel>
        <SectionTitle title="Count by building longer from shorter">
          How many bit strings of length n have no two consecutive 0s?
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">Start values: a₁ = 2 (0, 1), a₂ = 3 (01, 10, 11). Then aₙ = aₙ₋₁ + aₙ₋₂.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Why: a valid string ends in 1 (remove it, any valid length n−1 works: aₙ₋₁ ways) or ends in "10" (any valid length n−2 comes before: aₙ₋₂ ways).</p>
        <p className="mt-2 font-mono text-sm text-[#F4B942]">n: 1, 2, 3, 4, 5 → 2, 3, 5, 8, 13</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">These are the Fibonacci numbers shifted by two places. Recurrences describe growth step by step.</p>
      </Panel>

      <CheatKey
        title="Cheat key: counting techniques"
        tagline=""
        rows={[
          { label: "SUM / PRODUCT", value: "m + n (OR) and m × n (AND)." },
          { label: "PERMUTATION", value: "P(n, r) = n! / (n − r)!. Order matters, no repeats." },
          { label: "COMBINATION", value: "C(n, r) = n! / (r! (n − r)!). Order ignored, no repeats." },
          { label: "REPETITION", value: "n^r (order, repeats), n! / (n₁! n₂! …) (arrange with identical items)." },
          { label: "STARS & BARS", value: "C(n + k − 1, k − 1). n identical items to k people." },
          { label: "PIGEONHOLE / INCL-EXCL", value: "⌈N / k⌉ (guarantee) and |A| + |B| − |A ∩ B| (overlaps)." },
        ]}
      />
    </div>
  );
}

