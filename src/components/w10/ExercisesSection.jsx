import { WorkedExample } from "../shared/WorkedExample";
import { PageHeader } from "../shared/Proof";

const EXERCISES = [
  {
    tag: "EXERCISE 1",
    title: "Is 91 prime? Divisors and divisibility",
    given: [<p key="g">The integer 91.</p>],
    asked: [<p key="a">(a) Is 91 prime? (b) List all positive divisors of 24. (c) Is 135 divisible by 5 and by 9?</p>],
    steps: [
      { title: "Check 91", text: "Test prime divisors up to √91 ≈ 9.5.", formula: "91 ÷ 7 = 13, so 91 = 7 × 13." },
      { title: "Divisors of 24", formula: "1×24, 2×12, 3×8, 4×6 → {1, 2, 3, 4, 6, 8, 12, 24}" },
      { title: "Divisibility by 5 and 9", formula: "135 ends in 5 → ÷5. 1+3+5 = 9 → ÷9." },
    ],
    answer: "(a) Not prime (91 = 7 × 13). (b) {1, 2, 3, 4, 6, 8, 12, 24}. (c) Yes to both.",
  },
  {
    tag: "EXERCISE 2",
    title: "GCD and LCM by prime factorization",
    given: [<p key="g">a = 36, b = 48.</p>],
    asked: [<p key="a">Find (a) the prime factorization, (b) gcd(36, 48), (c) lcm(36, 48).</p>],
    steps: [
      { title: "Factorize", formula: "36 = 2² · 3²,   48 = 2⁴ · 3" },
      { title: "GCD = shared primes, lowest power", formula: "gcd = 2² · 3 = 12" },
      { title: "LCM = every prime, highest power", formula: "lcm = 2⁴ · 3² = 144" },
      { title: "Check", formula: "gcd × lcm = 12 × 144 = 1728 = 36 × 48 ✓" },
    ],
    answer: "gcd = 12, lcm = 144.",
  },
  {
    tag: "EXERCISE 3",
    title: "Modular arithmetic",
    given: [<p key="g">The mod operator.</p>],
    asked: [<p key="a">(a) 17 mod 5, (b) 29 mod 6, (c) 45 mod 8, (d) is 23 ≡ 5 (mod 9)?</p>],
    steps: [
      { title: "Keep the remainder", formula: "17 = 5×3+2 → 2\n29 = 6×4+5 → 5\n45 = 8×5+5 → 5" },
      { title: "Congruence", text: "23 ≡ 5 (mod 9) iff 9 | (23 − 5).", formula: "23 − 5 = 18 = 9 × 2, so yes." },
    ],
    answer: "(a) 2, (b) 5, (c) 5, (d) yes.",
  },
  {
    tag: "EXERCISE 4",
    title: "Sum rule: choose one elective",
    given: [<p key="g">4 programming, 3 networking, 2 database courses.</p>],
    asked: [<p key="a">Choosing exactly one course, how many choices?</p>],
    steps: [{ title: "OR means add", formula: "4 + 3 + 2 = 9" }],
    answer: "9 choices.",
  },
  {
    tag: "EXERCISE 5",
    title: "Product rule: usernames",
    given: [<p key="g">2 letters then 3 digits, repetition allowed, 26 letters, 10 digits.</p>],
    asked: [<p key="a">How many usernames?</p>],
    steps: [
      { title: "THEN means multiply", formula: "26 × 26 × 10 × 10 × 10" },
      { title: "Compute", formula: "26² × 10³ = 676,000" },
    ],
    answer: "676,000 usernames.",
  },
  {
    tag: "EXERCISE 6",
    title: "Pigeonhole principle",
    given: [<p key="g">25 students, 6 groups.</p>],
    asked: [<p key="a">Prove at least one group has at least 5 students.</p>],
    steps: [
      { title: "Apply ⌈N / k⌉", formula: "⌈25 / 6⌉ = ⌈4.17⌉ = 5" },
      { title: "Why", text: "If every group had at most 4, there would be at most 24 students.", formula: "6 × 4 = 24 < 25" },
    ],
    answer: "At least one group has ≥ 5 students.",
  },
  {
    tag: "EXERCISE 7",
    title: "Socks: guarantee a matching pair",
    given: [<p key="g">Socks in 4 colors: red, blue, green, yellow.</p>],
    asked: [<p key="a">Minimum socks to guarantee two of the same color?</p>],
    steps: [
      { title: "Worst case", text: "4 socks could all be different. The 5th must match.", formula: "4 + 1 = 5" },
    ],
    answer: "5 socks (4 boxes, 5 objects).",
  },
  {
    tag: "EXERCISE 8",
    title: "Permutations: arranging books",
    given: [<p key="g">5 different books.</p>],
    asked: [<p key="a">How many arrangements if all 5 are arranged?</p>],
    steps: [{ title: "Order matters", formula: "5! = 5 × 4 × 3 × 2 × 1 = 120" }],
    answer: "120 arrangements.",
  },
  {
    tag: "EXERCISE 9",
    title: "Permutations: two students together",
    given: [<p key="g">6 students in a line; two particular students must stand together.</p>],
    asked: [<p key="a">How many arrangements?</p>],
    steps: [
      { title: "Treat the pair as one block", formula: "5 blocks to arrange: 5! = 120" },
      { title: "Order inside the block", formula: "5! × 2 = 240" },
    ],
    answer: "240 arrangements.",
  },
  {
    tag: "EXERCISE 10",
    title: "Combinations: select 3 of 8",
    given: [<p key="g">8 students, choose 3.</p>],
    asked: [<p key="a">How many groups? Why combinations?</p>],
    steps: [
      { title: "Order does not matter", formula: "C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56" },
      { title: "Why", text: "The group {A, B, C} is the same as {B, A, C}, so we divide out the 3! orderings." },
    ],
    answer: "56 groups (combinations).",
  },
  {
    tag: "EXERCISE 11",
    title: "Generalized pigeonhole: 100 students, 3 electives",
    given: [<p key="g">100 students, each choosing History, Science, or Art.</p>],
    asked: [<p key="a">What minimum guarantees at least 34 choose the same class?</p>],
    steps: [
      { title: "Apply ⌈N / k⌉", formula: "⌈100 / 3⌉ = ⌈33.33⌉ = 34" },
    ],
    answer: "At least 34 students in some class.",
  },
  {
    tag: "EXERCISE 12",
    title: "Passwords with 4 letters",
    given: [<p key="g">4 different letters, a 3-letter password.</p>],
    asked: [<p key="a">How many passwords if letters may repeat?</p>],
    steps: [{ title: "Repeats allowed", formula: "4³ = 64" }],
    answer: "64 passwords (nʳ).",
  },
];

export default function ExercisesSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - EXERCISES" title="Number theory & counting exercises">
        Given, Asked, Solution. Try each one yourself before revealing the steps.
      </PageHeader>
      {EXERCISES.map((ex) => (
        <WorkedExample key={ex.tag} tag={ex.tag} title={ex.title} given={ex.given} asked={ex.asked} steps={ex.steps} answer={ex.answer} />
      ))}
    </div>
  );
}
