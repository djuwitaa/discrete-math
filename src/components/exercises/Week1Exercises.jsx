import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week1Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={1}
        title="Propositional Logic - Practice"
        intro="Each question follows Given / Asked / Solution. Build truth tables, check consistency, and solve logic puzzles step by step."
      />

      <GroupTitle>1. Propositions and connectives</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Evaluate a compound proposition"
        given={["p = true,  q = false."]}
        asked={["Find the truth value of (a) p ∧ q, (b) p ∨ q, (c) ¬p, (d) p → q."]}
        steps={[
          { title: "a) Conjunction p ∧ q", text: "AND is true only when both are true.", formula: "true ∧ false = false" },
          { title: "b) Disjunction p ∨ q", text: "OR is true when at least one is true.", formula: "true ∨ false = true" },
          { title: "c) Negation ¬p", formula: "¬true = false" },
          { title: "d) Implication p → q", text: "An implication is false only when the hypothesis is true and the conclusion is false.", formula: "true → false = false" },
        ]}
        answer="(a) false, (b) true, (c) false, (d) false."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Truth table: implication"
        given={["The proposition p → q."]}
        asked={["Write the full truth table and identify the only row where p → q is false."]}
        steps={[
          { title: "Build the table", text: "p → q is false only when p is true and q is false.", formula: "p   q   p → q\nT   T    T\nT   F    F   ← only false\nF   T    T\nF   F    T" },
        ]}
        answer="p → q is false only when p = T and q = F."
      />

      <ExerciseItem
        tag="QUESTION 3"
        title="System specifications: consistent?"
        given={["S1: The message is stored in the buffer OR retransmitted.", "S2: The message is NOT stored in the buffer.", "S3: If the message is stored in the buffer, then it is retransmitted."]}
        asked={["Are the three specifications consistent? Find an assignment if so."]}
        steps={[
          { title: "Translate", text: "Let p = stored, q = retransmitted.", formula: "S1: p ∨ q\nS2: ¬p\nS3: p → q" },
          { title: "Use S2 and S1", text: "Disjunctive syllogism gives q.", formula: "p ∨ q, ¬p  ∴  q" },
          { title: "Check S3", text: "With p = false, the implication p → q is automatically true.", formula: "p = false, q = true  →  all three true ✓" },
        ]}
        answer="Consistent: p = false, q = true (message not stored, retransmitted)."
      />

      <GroupTitle>2. Logic puzzle and equivalences</GroupTitle>

      <ExerciseItem
        tag="QUESTION 4"
        title="Knights and knaves"
        given={["On an island, knights always tell the truth and knaves always lie.", "Person A says: \"We are both knaves.\""]}
        asked={["Determine whether A and B are knights or knaves."]}
        steps={[
          { title: "Assume A is a knight", text: "Then A's statement must be true: both are knaves. But A is a knight, not a knave — contradiction.", formula: "Knight A says \"both knaves\" → A is a knave ✗" },
          { title: "So A is a knave", text: "A's statement is false: they are NOT both knaves.", formula: "A = knave, and B ≠ knave" },
          { title: "Conclusion", formula: "A = knave,  B = knight ✓" },
        ]}
        answer="A is a knave, B is a knight."
      />

      <ExerciseItem
        tag="QUESTION 5"
        title="Logical equivalence: implication as OR"
        given={["The propositions p → q and ¬p ∨ q."]}
        asked={["Show they are logically equivalent."]}
        steps={[
          { title: "Truth table", formula: "p   q   p→q   ¬p∨q\nT   T    T     T\nT   F    F     F\nF   T    T     T\nF   F    T     T" },
          { title: "Compare columns", text: "The two columns are identical, so the propositions are equivalent.", formula: "p → q ≡ ¬p ∨ q ✓" },
        ]}
        answer="Yes: p → q ≡ ¬p ∨ q."
      />

      <ExerciseItem
        tag="QUESTION 6"
        title="De Morgan's laws"
        given={["The negations of conjunctions and disjunctions."]}
        asked={["Write the negation of \"p ∧ q\" and of \"p ∨ q\"."]}
        steps={[
          { title: "Negate the AND", formula: "¬(p ∧ q) ≡ ¬p ∨ ¬q" },
          { title: "Negate the OR", formula: "¬(p ∨ q) ≡ ¬p ∧ ¬q" },
          { title: "English example", text: "\"Not (I study AND I pass)\" = \"I do not study OR I do not pass\".", formula: "¬(p ∧ q) = ¬p ∨ ¬q" },
        ]}
        answer="¬(p ∧ q) ≡ ¬p ∨ ¬q  and  ¬(p ∨ q) ≡ ¬p ∧ ¬q."
      />
    </div>
  );
}
