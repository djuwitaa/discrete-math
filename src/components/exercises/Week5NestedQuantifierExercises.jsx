import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week5NestedQuantifierExercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={5}
        title="Nested Quantifier Exercises"
        intro="For each question, write the quantifiers from the English wording, then check what their order says."
      />

      <GroupTitle>1. Compare quantifier order</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Does the order of quantifiers change the claim?"
        scenario={[
          "A teacher writes the small domain D = {1, 2, 3} on the board and asks two students to read the same pair of English sentences. The first student reads 'for every x, there is a y' and happily chooses a different y each time. The second student reads 'there is a y' first and insists that one y must work for all three values. The class must decide which reading matches which formula and whether the order changes the truth value.",
        ]}
        given={["Domain: D = {1, 2, 3}.", "P(x, y): x ≠ y."]}
        asked={["Write and evaluate both statements:", "a) For every x, there is a y different from x.", "b) There is a y different from every x."]}
        steps={[
          { title: "a) Choose y separately for each x", text: "The phrase 'for every x' comes first, so ∀x is outer. The y may depend on the chosen x.", formula: "∀x∃y (x ≠ y)" },
          { title: "Check a", text: "For x = 1 choose y = 2. For x = 2 choose y = 1. For x = 3 choose y = 1. Each x has a different y, so the statement is true." },
          { title: "b) Choose one y for all x", text: "The phrase 'there is a y' comes first, so ∃y is outer. That same y must differ from every x.", formula: "∃y∀x (x ≠ y)" },
          { title: "Check b", text: "Whichever y is chosen from D, x can be that same value. Then x ≠ y is false. No y works for every x, so the statement is false." },
        ]}
        answer="a) ∀x∃y(x ≠ y) is TRUE. b) ∃y∀x(x ≠ y) is FALSE. Changing the quantifier order changes the claim."
      />

      <GroupTitle>2. Translate and evaluate over the real numbers</GroupTitle>

      <ExerciseItem
        tag="QUESTION 2"
        title="Can one y work for every x?"
        scenario={[
          "In an algebra lecture, the equation x + y = 0 appears on the board. The lecturer asks whether the sentence 'for every x there is a y' and the sentence 'there is a y for every x' are really the same claim. A student suggests choosing y = -x, and the class must check whether that choice is allowed in both sentences.",
        ]}
        given={["Domain for x and y: real numbers.", "P(x, y): x + y = 0."]}
        asked={["Translate and determine the truth value of:", "a) For every x, there is a y such that x + y = 0.", "b) There is a y such that x + y = 0 for every x."]}
        steps={[
          { title: "a) The choice of y may depend on x", text: "For each real x, choose y = -x. This y is real and makes the equation true.", formula: "∀x∃y (x + y = 0)\nTRUE: for any x, choose y = -x." },
          { title: "b) One fixed y must work for all x", text: "The existential quantifier comes first, so y cannot change when x changes. For any proposed y, choose x = 1 - y. Then x + y = 1, not 0.", formula: "∃y∀x (x + y = 0)\nFALSE: for any y, x = 1 - y is a counterexample." },
          { title: "Compare", text: "In part a, y is selected after x and may vary. In part b, one y must work for every x." },
        ]}
        answer="a) ∀x∃y(x + y = 0) is TRUE. b) ∃y∀x(x + y = 0) is FALSE."
      />
    </div>
  );
}