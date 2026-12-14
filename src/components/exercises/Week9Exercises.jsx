import { Fragment } from "react";
import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

// Every problem is a full scenario, not a one-line drill. Students should
// practise pulling out the Given data, turning the story into Asked parts,
// and then solving each part in order.
const GROUPS = [
  {
    title: "1. Sets and set operations",
    items: [
      {
        tag: "QUESTION 1",
        title: "Membership and subsets on a club roster",
        given: [
          "During orientation week, a coordinator surveys the eight first-year students who returned the club form. The universal set is U = {1, 2, 3, 4, 5, 6, 7, 8}, where each number is a student ID.",
          "A is the set of students who signed up for the robotics club: A = {1, 2, 3, 4}.",
          "B is the set of students who signed up for the debate club: B = {3, 4, 5, 6}.",
          "The coordinator insists that every answer be justified with ∈, ∉, or ⊆, not just a yes or no.",
        ],
        asked: [
          "(a) Is student 5 in the robotics club? Is student 5 in the debate club?",
          "(b) Is student 3 in both clubs? Name the set that contains exactly the students in both.",
          "(c) Is A ⊆ U? Is B ⊆ A? Explain the difference between the two answers.",
          "(d) List the students who joined at least one club.",
          "(e) List the students who joined neither club.",
        ],
        steps: [
          { title: "Separate membership from subsets", text: "x ∈ S asks about one element. X ⊆ Y asks whether every element of X is in Y. Keep the two questions apart before computing anything.", formula: "membership: x ∈ S\nsubset: X ⊆ Y ⇔ (x ∈ X → x ∈ Y) for every x" },
          { title: "(a) Locate student 5", text: "Read each roster. Student 5 is not printed in A, but it is printed in B.", formula: "5 ∉ A\n5 ∈ B" },
          { title: "(b) Find the overlap", text: "A student is in both clubs exactly when the ID appears in both rosters. The common IDs are 3 and 4.", formula: "A ∩ B = {3, 4}\n3 ∈ A ∩ B ✓" },
          { title: "(c) Test the subsets", text: "A ⊆ U because every ID in A is one of the eight surveyed. B ⊄ A because B contains 5 and 6, which are not in A.", formula: "A ⊆ U ✓\nB ⊄ A since 5 ∈ B but 5 ∉ A" },
          { title: "(d)–(e) Split U into three parts", text: "Combine the rosters for 'at least one'. Whatever remains in U is 'neither'.", formula: "A ∪ B = {1, 2, 3, 4, 5, 6}\nneither = U − (A ∪ B) = {7, 8}" },
        ],
        answer: "(a) 5 ∉ A and 5 ∈ B. (b) Yes, 3 ∈ A ∩ B = {3, 4}. (c) A ⊆ U is true; B ⊄ A because 5, 6 ∈ B but 5, 6 ∉ A. (d) A ∪ B = {1, 2, 3, 4, 5, 6}, six students. (e) {7, 8} joined neither club.",
      },
      {
        tag: "QUESTION 2",
        title: "Power set of a topping bar",
        given: [
          "A dessert stall lets a customer choose any combination of two toppings, a and b. A customer may also choose no topping at all.",
          "The set of available toppings is S = {a, b}. The owner wants every possible combination printed on a price board, including the empty choice.",
          "The board must also leave room for a third topping c that may be added next month.",
        ],
        asked: [
          "(a) List every subset of S; this list is the power set P(S).",
          "(b) State |P(S)| and justify it with the 2ⁿ rule.",
          "(c) If topping c is added, how many possible combinations will the board need, without listing them all?",
          "(d) Which subsets in (a) contain topping a?",
        ],
        steps: [
          { title: "Build the list by size", text: "A subset is any selection. Start with the smallest selection (no toppings), then one topping, then two.", formula: "size 0: ∅\nsize 1: {a}, {b}\nsize 2: {a, b}" },
          { title: "(a) Write the power set", formula: "P(S) = {∅, {a}, {b}, {a, b}}" },
          { title: "(b) Count with 2ⁿ", text: "Each of the n toppings is either chosen or not chosen: 2 independent choices per topping.", formula: "n = 2 → |P(S)| = 2² = 4 ✓" },
          { title: "(c) Add topping c", text: "Now n = 3. Every old subset either keeps c out or adds c, so the list doubles.", formula: "|P({a, b, c})| = 2³ = 8" },
          { title: "(d) Scan for a", text: "Look at each subset in the list and keep the ones where a appears.", formula: "{a}, {a, b} → 2 subsets" },
        ],
        answer: "(a) P(S) = {∅, {a}, {b}, {a, b}}. (b) |P(S)| = 2² = 4. (c) 2³ = 8 combinations. (d) {a} and {a, b}.",
      },
      {
        tag: "QUESTION 3",
        title: "Two study groups, five set operations, one check",
        given: [
          "A student council surveys the same eight students, IDs 1 to 8, and records which study group each student attends.",
          "A = students who attend the morning study group = {1, 2, 3, 4}.",
          "B = students who attend the evening study group = {3, 4, 5, 6}.",
          "The council must report each combination separately, interpret the complement of A, and verify its union count with inclusion–exclusion.",
        ],
        asked: [
          "(a) Find A ∪ B and |A ∪ B|.",
          "(b) Find A ∩ B and describe who these students are.",
          "(c) Find A − B and B − A. What is the difference between the two answers?",
          "(d) Find Aᶜ inside U and interpret it.",
          "(e) Verify |A ∪ B| with inclusion–exclusion, then count the students in exactly one group.",
        ],
        steps: [
          { title: "(a) Union", text: "Collect every ID that appears in at least one roster, writing repeats only once.", formula: "A ∪ B = {1, 2, 3, 4, 5, 6}\n|A ∪ B| = 6" },
          { title: "(b) Intersection", text: "Keep the IDs that appear in both rosters.", formula: "A ∩ B = {3, 4}\nThese two students attend both groups." },
          { title: "(c) Differences", text: "A − B keeps A and removes B; B − A does the reverse. Same size here, but different students, so difference is not commutative.", formula: "A − B = {1, 2}\nB − A = {5, 6}" },
          { title: "(d) Complement", text: "Aᶜ is everything in U that is not in A. It may still be in B.", formula: "Aᶜ = U − A = {5, 6, 7, 8}\n5 and 6 are in B, yet still outside A." },
          { title: "(e) Inclusion–exclusion", text: "Add the two sizes, then subtract the overlap once because it was counted twice.", formula: "|A ∪ B| = |A| + |B| − |A ∩ B|\n= 4 + 4 − 2 = 6 ✓" },
          { title: "Exactly one group", text: "Exactly one means in A − B or in B − A. The overlap and the outside region are both excluded.", formula: "|A ⊕ B| = |A − B| + |B − A| = 2 + 2 = 4\nor |A ∪ B| − |A ∩ B| = 6 − 2 = 4" },
        ],
        answer: "(a) A ∪ B = {1, 2, 3, 4, 5, 6}, so |A ∪ B| = 6. (b) A ∩ B = {3, 4}: these students attend both groups. (c) A − B = {1, 2}; B − A = {5, 6}. (d) Aᶜ = {5, 6, 7, 8}. (e) 4 + 4 − 2 = 6 ✓; exactly one group = 4 students.",
      },
      {
        tag: "QUESTION 4",
        title: "Café combo board as a Cartesian product",
        given: [
          "A café is printing a combo board. A drink is chosen from A = {c, t}, where c = coffee and t = tea.",
          "A snack is chosen from B = {k, s, a}, where k = croissant, s = toast, and a = cake.",
          "A combo is written as an ordered pair (drink, snack), and every possible pair must appear exactly once.",
          "A third drink, juice (j), is planned for next semester.",
        ],
        asked: [
          "(a) List A × B.",
          "(b) Find |A × B| and explain it with the product rule.",
          "(c) How many combos contain tea? Write this as a Cartesian product of a smaller set with B.",
          "(d) How many combos will the new board have once juice is added?",
        ],
        steps: [
          { title: "(a) Pair each drink with each snack", text: "Keep the drink in the first coordinate and the snack in the second; order matters.", formula: "A × B = {(c,k), (c,s), (c,a),\n         (t,k), (t,s), (t,a)}" },
          { title: "(b) Use the product rule", formula: "|A × B| = |A| × |B| = 2 × 3 = 6" },
          { title: "(c) Fix the first coordinate to tea", text: "The second coordinate still runs over all three snacks.", formula: "{t} × B = {(t,k), (t,s), (t,a)}\n3 combos" },
          { title: "(d) Add juice", text: "The drink set becomes {c, t, j}, the snack set is unchanged, so multiply again.", formula: "|{c, t, j} × B| = 3 × 3 = 9\nadds the 3 juice combos" },
        ],
        answer: "(a) A × B = {(c,k), (c,s), (c,a), (t,k), (t,s), (t,a)}. (b) 2 × 3 = 6 combos. (c) {t} × B = {(t,k), (t,s), (t,a)}, so 3 combos. (d) 3 × 3 = 9 combos.",
      },
    ],
  },
  {
    title: "2. Functions",
    items: [
      {
        tag: "QUESTION 5",
        title: "Seats and project groups: injective or surjective?",
        given: [
          "Three students a, b, c are assigned seats in a lab with four numbered seats {1, 2, 3, 4}. The seating rule is f(a) = 1, f(b) = 2, f(c) = 3.",
          "The same three students are assigned to two project groups {1, 2} by g(a) = 1, g(b) = 2, g(c) = 1.",
          "Recall: injective means no two inputs share an output; surjective means the range equals the whole codomain; bijective means both properties hold.",
        ],
        asked: [
          "(a) Is f injective? Is f surjective? Which seat is never used?",
          "(b) Is g injective? Is g surjective? Which students share a group?",
          "(c) Is either f or g bijective?",
          "(d) If the lab instead had only three seats {1, 2, 3}, would f become bijective? Explain.",
        ],
        steps: [
          { title: "List the ranges first", text: "The range is the set of outputs that actually appear. Comparing it with the codomain answers the surjective question.", formula: "range(f) = {1, 2, 3}\nrange(g) = {1, 2}" },
          { title: "(a) Test f", text: "The three outputs 1, 2, 3 are distinct, so no two students share a seat. Seat 4 is never used, so not every seat is taken.", formula: "f is injective ✓\n4 ∈ codomain but 4 ∉ range(f) → not surjective ✗" },
          { title: "(b) Test g", text: "Students a and c both map to group 1, so two inputs share an output. Both groups 1 and 2 are used by someone.", formula: "g(a) = g(c) = 1 → not injective ✗\nrange(g) = {1, 2} = codomain → surjective ✓" },
          { title: "(c) Check bijective", text: "A function is bijective only when it is both injective and surjective. One missing property is enough to rule it out.", formula: "f: not surjective → not bijective\ng: not injective → not bijective" },
          { title: "(d) Shrink the codomain", text: "With three seats the codomain is {1, 2, 3}. f is still injective and now every seat is used, so both properties hold.", formula: "f: {a, b, c} → {1, 2, 3} is one-to-one and onto → bijective ✓" },
        ],
        answer: "(a) f is injective but not surjective; seat 4 is unused. (b) g is surjective but not injective; a and c share group 1. (c) Neither is bijective. (d) Yes: with codomain {1, 2, 3}, f becomes bijective.",
      },
      {
        tag: "QUESTION 6",
        title: "Loyalty points, shipping, and composition order",
        given: [
          "An online store has two pricing rules. f(x) = 2x converts a purchase amount x dollars into loyalty points.",
          "g(x) = x + 3 adds a flat three-dollar shipping fee to an amount x.",
          "The manager wants both orderings: points first then shipping, and shipping first then points.",
        ],
        asked: [
          "(a) Find (f ∘ g)(x) and describe what it does to a purchase of x dollars.",
          "(b) Find (g ∘ f)(x) and describe the order of operations.",
          "(c) Evaluate both at x = 5. Which order charges the customer more?",
          "(d) Are f ∘ g and g ∘ f the same function? What does that show about composition?",
        ],
        steps: [
          { title: "(a) Apply g, then f", text: "In f ∘ g the inner function g runs first. Add shipping, then double the result.", formula: "(f ∘ g)(x) = f(g(x)) = f(x + 3) = 2(x + 3) = 2x + 6" },
          { title: "(b) Apply f, then g", text: "In g ∘ f the order is reversed: double first, then add the flat fee.", formula: "(g ∘ f)(x) = g(f(x)) = g(2x) = 2x + 3" },
          { title: "(c) Evaluate at x = 5", formula: "(f ∘ g)(5) = 2(5) + 6 = 16\n(g ∘ f)(5) = 2(5) + 3 = 13\npoints-first-then-shipping costs 3 more" },
          { title: "(d) Compare the formulas", text: "Different expressions define different functions, so composition is not commutative in general.", formula: "2x + 6 ≠ 2x + 3\nf ∘ g ≠ g ∘ f" },
        ],
        answer: "(a) (f ∘ g)(x) = 2x + 6: add 3, then double. (b) (g ∘ f)(x) = 2x + 3: double, then add 3. (c) 16 versus 13; points-first costs more. (d) They are different functions; composition is not commutative.",
      },
    ],
  },

  {
    title: "3. Sequences and summations",
    items: [
      {
        tag: "QUESTION 7",
        title: "A savings jar with a recurrence",
        given: [
          "Maya starts a savings jar with 3 dollars in week 1.",
          "At the end of every later week she adds exactly 2 dollars, so the amount at the end of week n satisfies a₁ = 3 and aₙ = aₙ₋₁ + 2 for n ≥ 2.",
          "She wants to predict the balance without counting week by week.",
        ],
        asked: [
          "(a) Find a₂, a₃, a₄, a₅.",
          "(b) Find a₁₀ using a closed form, not by listing terms.",
          "(c) Give a closed formula for aₙ and check it at n = 1 and n = 5.",
          "(d) In which week does the jar first reach at least 25 dollars?",
        ],
        steps: [
          { title: "(a) Unroll the recurrence", text: "Each term is the previous term plus 2.", formula: "a₂ = 3 + 2 = 5\na₃ = 5 + 2 = 7\na₄ = 7 + 2 = 9\na₅ = 9 + 2 = 11" },
          { title: "Spot the pattern", text: "The first term is 3 and each of the n − 1 steps adds 2, so the total added after n − 1 steps is 2(n − 1).", formula: "aₙ = 3 + 2(n − 1) = 2n + 1" },
          { title: "(c) Check the closed form", formula: "n = 1: 2(1) + 1 = 3 ✓\nn = 5: 2(5) + 1 = 11 ✓" },
          { title: "(b) Evaluate at n = 10", formula: "a₁₀ = 2(10) + 1 = 21" },
          { title: "(d) Solve the inequality", text: "Set the closed form at least 25 and solve for the first whole week.", formula: "2n + 1 ≥ 25 → 2n ≥ 24 → n ≥ 12\nIn week 12 the jar first reaches 25." },
        ],
        answer: "(a) 5, 7, 9, 11. (b) a₁₀ = 21. (c) aₙ = 2n + 1; checks at n = 1 and n = 5. (d) Week 12.",
      },
      {
        tag: "QUESTION 8",
        title: "Three budgets written with sigma notation",
        given: [
          "A club treasurer is adding three small budgets, each written with sigma notation.",
          "Budget 1 is k dollars for k = 1 to 5, one payment per day.",
          "Budget 2 is j² dollars for j = 1 to 4.",
          "Budget 3 is (2i + 1) dollars for i = 1, 2, 3.",
          "She must expand each sigma, add the terms, and report which budget is largest.",
        ],
        asked: [
          "(a) Evaluate Σₖ₌₁⁵ k.",
          "(b) Evaluate Σⱼ₌₁⁴ j².",
          "(c) Evaluate Σᵢ₌₁³ (2i + 1).",
          "(d) Which budget is largest, and by how much does it beat the smallest?",
        ],
        steps: [
          { title: "(a) Expand the index", formula: "Σₖ₌₁⁵ k = 1 + 2 + 3 + 4 + 5 = 15" },
          { title: "(b) Square each index", formula: "Σⱼ₌₁⁴ j² = 1 + 4 + 9 + 16 = 30" },
          { title: "(c) Substitute i = 1, 2, 3", formula: "i = 1: 3,  i = 2: 5,  i = 3: 7\nΣᵢ₌₁³ (2i + 1) = 3 + 5 + 7 = 15" },
          { title: "(d) Compare the totals", formula: "totals = 15, 30, 15\nlargest = 30 (squares), smallest = 15\ngap = 30 − 15 = 15" },
        ],
        answer: "(a) 15. (b) 30. (c) 15. (d) The squares budget is largest (30); it beats the two 15-dollar budgets by 15.",
      },
      {
        tag: "QUESTION 9",
        title: "Event attendance and the size of a union",
        given: [
          "A department has 40 students. It runs a coding workshop A and a math talk B.",
          "20 students attended the coding workshop, 15 attended the math talk, and 5 attended both.",
          "Every student either attended at least one of the two events or attended neither.",
        ],
        asked: [
          "(a) Find |A ∪ B| with inclusion–exclusion.",
          "(b) How many attended only coding? Only math?",
          "(c) How many attended exactly one event?",
          "(d) How many attended neither event?",
          "(e) A student is chosen at random from the 40. What is the probability of picking someone who attended neither?",
        ],
        steps: [
          { title: "(a) Apply inclusion–exclusion", text: "Add the two attendance counts, then subtract the students counted twice.", formula: "|A ∪ B| = |A| + |B| − |A ∩ B|\n= 20 + 15 − 5 = 30" },
          { title: "(b) Remove the overlap from each side", text: "Only coding means in A but not B; only math means in B but not A.", formula: "only coding = 20 − 5 = 15\nonly math = 15 − 5 = 10" },
          { title: "(c) Add the two exclusive groups", text: "The 'only' groups are disjoint; the 5 who attended both are excluded.", formula: "exactly one = 15 + 10 = 25\nor |A ∪ B| − |A ∩ B| = 30 − 5 = 25" },
          { title: "(d) Subtract from the whole department", formula: "neither = 40 − |A ∪ B| = 40 − 30 = 10" },
          { title: "(e) Turn the count into a probability", formula: "P(neither) = 10/40 = 1/4 = 25%" },
        ],
        answer: "(a) |A ∪ B| = 30. (b) Only coding = 15; only math = 10. (c) Exactly one = 25. (d) Neither = 10. (e) P(neither) = 1/4 = 25%.",
      },
    ],
  },
];

export default function Week9Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={9}
        title="Sets, Functions, Sequences & Sums - Practice"
        intro="Every problem on this sheet is a full scenario, not a one-line drill. Read the story, copy the Given data into symbols, turn each Asked letter into a target, and then work the Solution one step at a time."
      />

      <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
        <p className="text-xs font-semibold tracking-wide text-[#B48CFF]">HOW TO ATTACK A LONG QUESTION</p>
        <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-[#C9BFE3]">
          <p><span className="font-mono text-[#F4B942]">1.</span> Read once for the story, then again for the numbers.</p>
          <p><span className="font-mono text-[#F4B942]">2.</span> Copy every fact into the Given box using symbols.</p>
          <p><span className="font-mono text-[#F4B942]">3.</span> Split the Asked part into (a), (b), (c) targets.</p>
          <p><span className="font-mono text-[#F4B942]">4.</span> Solve in order and check the answer against the story.</p>
        </div>
      </div>

      {GROUPS.map((group) => (
        <Fragment key={group.title}>
          <GroupTitle>{group.title}</GroupTitle>
          {group.items.map((item) => (
            <ExerciseItem key={item.tag} {...item} />
          ))}
        </Fragment>
      ))}
    </div>
  );
}

