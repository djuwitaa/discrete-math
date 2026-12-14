import { WorkedExample } from "../shared/WorkedExample";
import { PageHeader } from "../shared/Proof";

const EXERCISES = [
  {
    tag: "EXERCISE 1",
    title: "Is 91 prime? Divisors and divisibility",
    scenario: <p>A student finds the number 91 in a puzzle book that claims it is prime. Instead of trusting the claim, the student tests prime divisors up to √91 and also practises listing all divisors of 24 and applying the divisibility tests for 5 and 9.</p>,
    given: [<p key="g">The integer 91.</p>, <p key="g2">Test primes up to √91 ≈ 9.5: 2, 3, 5, 7.</p>],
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
    scenario: <p>A workshop has two gears with 36 and 48 teeth. The engineer needs the largest equal-size tooth spacing that fits both gears, and also the smallest number of teeth at which the two gears return to their starting alignment. Those two questions are exactly gcd and lcm.</p>,
    given: [<p key="g">a = 36, b = 48.</p>, <p key="g2">Both are positive integers.</p>],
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
    scenario: <p>A programmer is writing a small scheduling feature that wraps around a 9-hour clock face. To check the logic, the programmer tests a few remainders and then asks whether 23 and 5 land on the same position of the 9-hour clock.</p>,
    given: [<p key="g">The mod operator: a mod n is the remainder after dividing by n.</p>, <p key="g2">Congruence: a ≡ b (mod n) means n divides (a − b).</p>],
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
    scenario: <p>A first-year student must choose exactly one elective for the semester. The timetable lists 4 programming courses, 3 networking courses, and 2 database courses, and the student wants to know how many options are open without listing them all.</p>,
    given: [<p key="g">4 programming, 3 networking, 2 database courses.</p>, <p key="g2">Exactly one course is chosen, from one of the three disjoint lists.</p>],
    asked: [<p key="a">Choosing exactly one course, how many choices?</p>],
    steps: [{ title: "OR means add", formula: "4 + 3 + 2 = 9" }],
    answer: "9 choices.",
  },
  {
    tag: "EXERCISE 5",
    title: "Product rule: usernames",
    scenario: <p>A startup is generating default usernames for new accounts. Each username is exactly two letters followed by three digits, and letters and digits may repeat. The engineering team needs the total size of the username space before choosing a naming scheme.</p>,
    given: [<p key="g">2 letters then 3 digits, repetition allowed, 26 letters, 10 digits.</p>, <p key="g2">Each position is chosen independently.</p>],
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
    scenario: <p>A teacher divides a class of 25 students into 6 project groups. A colleague claims that no matter how the students are distributed, at least one group must contain 5 or more students. The teacher wants a proof, not a guess.</p>,
    given: [<p key="g">25 students, 6 groups.</p>, <p key="g2">Every student joins exactly one group.</p>],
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
    scenario: <p>Someone is packing for a trip in a dark room and cannot see the sock colours. The drawer contains socks in 4 colours, and the traveller wants the smallest number to grab so that a matching pair is guaranteed, no matter how unlucky the draw is.</p>,
    given: [<p key="g">Socks in 4 colors: red, blue, green, yellow.</p>, <p key="g2">Socks are drawn without looking.</p>],
    asked: [<p key="a">Minimum socks to guarantee two of the same color?</p>],
    steps: [
      { title: "Worst case", text: "4 socks could all be different. The 5th must match.", formula: "4 + 1 = 5" },
    ],
    answer: "5 socks (4 boxes, 5 objects).",
  },
  {
    tag: "EXERCISE 8",
    title: "Permutations: arranging books",
    scenario: <p>A librarian is reshelving 5 different books on a display shelf. Every arrangement is visually distinct because each book is unique, and the librarian wants to know how many orders are possible before deciding whether to rotate the display daily.</p>,
    given: [<p key="g">5 different books.</p>, <p key="g2">All 5 books are placed in a single row.</p>],
    asked: [<p key="a">How many arrangements if all 5 are arranged?</p>],
    steps: [{ title: "Order matters", formula: "5! = 5 × 4 × 3 × 2 × 1 = 120" }],
    answer: "120 arrangements.",
  },
  {
    tag: "EXERCISE 9",
    title: "Permutations: two students together",
    scenario: <p>A class is lining up for a group photo. Two friends insist on standing next to each other, and the photographer needs to count how many line-ups satisfy that condition without writing out every arrangement.</p>,
    given: [<p key="g">6 students in a line; two particular students must stand together.</p>, <p key="g2">The two friends may stand in either order.</p>],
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
    scenario: <p>A quiz club must send 3 of its 8 members to a tournament. The club president starts counting ordered line-ups, but the secretary points out that picking A, then B, then C names the same squad as picking C, then A, then B, so the answer should count groups rather than orders.</p>,
    given: [<p key="g">8 students, choose 3.</p>, <p key="g2">The order of selection does not matter.</p>],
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
    scenario: <p>An academic advisor surveys 100 students, each of whom picks exactly one favourite elective from History, Science, or Art. Before ordering posters, the advisor wants the guaranteed minimum number of students who share the same favourite.</p>,
    given: [<p key="g">100 students, each choosing History, Science, or Art.</p>, <p key="g2">Each student chooses exactly one elective.</p>],
    asked: [<p key="a">What minimum guarantees at least 34 choose the same class?</p>],
    steps: [
      { title: "Apply ⌈N / k⌉", formula: "⌈100 / 3⌉ = ⌈33.33⌉ = 34" },
    ],
    answer: "At least 34 students in some class.",
  },
  {
    tag: "EXERCISE 12",
    title: "Passwords with 4 letters",
    scenario: <p>A puzzle game gives the player 4 letter tiles and asks them to build a 3-letter code, where the same tile may be reused. The game designer needs to know how many codes exist in order to set a fair score target.</p>,
    given: [<p key="g">4 different letters, a 3-letter password.</p>, <p key="g2">Letters may repeat, and position matters.</p>],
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
        <WorkedExample key={ex.tag} tag={ex.tag} title={ex.title} scenario={ex.scenario} given={ex.given} asked={ex.asked} steps={ex.steps} answer={ex.answer} />
      ))}
    </div>
  );
}
