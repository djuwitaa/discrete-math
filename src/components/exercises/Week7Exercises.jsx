import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week7Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={7}
        title="Proof and Proof Methods - Practice"
        intro="Each proof is broken into the Given / Asked / Solution format. Reveal the steps one at a time and try to complete the proof yourself first."
      />

      <GroupTitle>1. Direct proof, contraposition, contradiction</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Direct proof: even square"
        given={["n is an even integer."]}
        asked={["Prove that n² is even."]}
        steps={[
          { title: "State the definition", text: "If n is even, then n = 2k for some integer k.", formula: "n = 2k,  k ∈ ℤ" },
          { title: "Square both sides", formula: "n² = (2k)² = 4k² = 2(2k²)" },
          { title: "Conclusion", text: "n² is 2 times the integer 2k², so by definition n² is even.", formula: "n² = 2m  where  m = 2k² ∈ ℤ  →  n² is even ✓" },
        ]}
        answer="Since n = 2k, we get n² = 4k² = 2(2k²), which is even."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Proof by contraposition"
        given={["If 3n + 2 is odd, then n is odd (for integer n)."]}
        asked={["Prove the statement."]}
        steps={[
          { title: "Write the contrapositive", text: "Instead of proving p → q, prove the equivalent ¬q → ¬p.", formula: "Contrapositive: if n is even, then 3n + 2 is even." },
          { title: "Assume n is even", text: "Let n = 2k.", formula: "n = 2k" },
          { title: "Compute 3n + 2", formula: "3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k + 1)" },
          { title: "Conclusion", text: "3n + 2 is 2 times an integer, so it is even. The contrapositive holds, so the original holds.", formula: "3n + 2 even ✓  →  original statement true ✓" },
        ]}
        answer="Proved by contraposition: n even ⟹ 3n+2 even."
      />

      <ExerciseItem
        tag="QUESTION 3"
        title="Proof by contradiction: √2 is irrational"
        given={["√2."]}
        asked={["Prove that √2 is irrational."]}
        steps={[
          { title: "Assume the opposite", text: "Suppose √2 is rational, so it can be written in lowest terms.", formula: "√2 = a/b,  with gcd(a, b) = 1" },
          { title: "Square and clear the fraction", formula: "2 = a²/b²  →  a² = 2b²" },
          { title: "a² even ⟹ a even", text: "a² is even, so a is even. Write a = 2k.", formula: "a = 2k  →  a² = 4k² = 2b²  →  b² = 2k²" },
          { title: "b is also even", text: "Now b² is even, so b is even too.", formula: "b even → contradiction (gcd(a,b) ≥ 2 ≠ 1)" },
          { title: "Conclusion", text: "Our assumption led to a contradiction, so √2 cannot be rational.", formula: "∴ √2 is irrational ✓" },
        ]}
        answer="Assuming √2 = a/b in lowest terms forces both a and b even — a contradiction. So √2 is irrational."
      />

      <GroupTitle>2. Games and tiling puzzles</GroupTitle>

      <ExerciseItem
        tag="QUESTION 4"
        title="Domino tiling of a checkerboard"
        given={["A standard 8 × 8 checkerboard.", "Remove two opposite corner squares (both of the same colour).", "Dominoes cover exactly two adjacent squares."]}
        asked={["Can the remaining 62 squares be tiled completely by dominoes? Justify."]}
        steps={[
          { title: "Colour argument", text: "A standard board has 32 black and 32 white squares. A domino always covers one black and one white.", formula: "32 black + 32 white, each domino = 1 black + 1 white" },
          { title: "What the corners do", text: "Opposite corners are the SAME colour. Removing them leaves an imbalance.", formula: "62 squares = 30 black + 32 white (not equal)" },
          { title: "Conclusion", text: "Every domino needs one of each colour, but there are not equal numbers left.", formula: "30 black ≠ 32 white → impossible to tile" },
        ]}
        answer="Impossible: opposite corners are the same colour, leaving 30 vs 32 squares, so dominoes cannot cover them evenly."
      />

      <ExerciseItem
        tag="QUESTION 5"
        title="Chomp: who wins?"
        given={["Chomp: a chocolate bar, the top-left square is poison.", "Players take turns choosing a square and eating it plus everything below and to its right.", "Whoever eats the poison square loses."]}
        asked={["Show that the first player has a winning strategy (strategy-stealing argument)."]}
        steps={[
          { title: "The idea", text: "Assume the second player has a winning strategy, then show the first player can steal it.", formula: "Contradiction argument" },
          { title: "First move", text: "First player takes the bottom-right square only (a legal move that cannot be poison, unless the bar is 1×1).", formula: "Remove only the bottom-right square" },
          { title: "Steal the strategy", text: "If the second player had a reply that wins, the first player could have made that same move first and left the second player in the losing position.", formula: "First player wins ✓ (for any bar larger than 1×1)" },
        ]}
        answer="By strategy stealing, the first player always has a winning strategy (for bars bigger than 1×1)."
      />

      <GroupTitle>3. Induction</GroupTitle>

      <ExerciseItem
        tag="QUESTION 6"
        title="Induction: sum of the first n integers"
        given={["The claim: 1 + 2 + … + n = n(n + 1)/2."]}
        asked={["Prove the claim for all n ≥ 1 by mathematical induction."]}
        steps={[
          { title: "Base case (n = 1)", text: "Check the formula holds at the start.", formula: "LHS = 1,  RHS = 1·(1+1)/2 = 1  ✓" },
          { title: "Inductive hypothesis", text: "Assume the formula holds for n = k.", formula: "1 + 2 + … + k = k(k+1)/2" },
          { title: "Inductive step (n = k+1)", text: "Add the next term and simplify using the hypothesis.", formula: "1+2+…+k+(k+1)\n= k(k+1)/2 + (k+1)\n= (k+1)(k/2 + 1)\n= (k+1)(k+2)/2" },
          { title: "Conclusion", text: "The formula holds for k+1, so by induction it holds for all n ≥ 1.", formula: "∀ n ≥ 1:  1+2+…+n = n(n+1)/2  ✓" },
        ]}
        answer="Base case holds; the inductive step gives (k+1)(k+2)/2, so the claim holds for all n."
      />

      <ExerciseItem
        tag="QUESTION 7"
        title="Existence proof: a constructive example"
        given={["The task of finding an integer solution."]}
        asked={["Prove that there exist integers x and y such that x² − 4y = 0 (and x ≠ 0)."]}
        steps={[
          { title: "Try a value", text: "A constructive proof just needs one working example.", formula: "Let x = 2, y = 1" },
          { title: "Check", formula: "x² − 4y = 4 − 4 = 0  ✓  and x ≠ 0" },
        ]}
        answer="x = 2, y = 1 works, so such integers exist."
      />
    </div>
  );
}
