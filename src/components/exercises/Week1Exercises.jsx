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
        scenario={[
          "A student is testing a small logic circuit before a lab session. The circuit has two input wires labelled p and q. The lab manual says p is currently HIGH (true) while q is LOW (false), and the student must predict four output lamps: AND, OR, NOT p, and the implication lamp p → q.",
        ]}
        given={["p = true, q = false.", "∧ = AND, ∨ = OR, ¬ = NOT, → = implication."]}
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
        scenario={[
          "A programming club is documenting when its deployment rule fires. The rule says: 'If the build passes, then the app is deployed.' Before trusting the rule, the club wants a complete truth table so that nobody misreads the one bad case as a broken build.",
        ]}
        given={["p = the build passes.", "q = the app is deployed.", "The rule is p → q."]}
        asked={["Write the full truth table and identify the only row where p → q is false."]}
        steps={[
          { title: "Build the table", text: "p → q is false only when p is true and q is false.", formula: "p   q   p → q\nT   T    T\nT   F    F   ← only false\nF   T    T\nF   F    T" },
        ]}
        answer="p → q is false only when p = T and q = F."
      />

      <ExerciseItem
        tag="QUESTION 3"
        title="System specifications: consistent?"
        scenario={[
          "A messaging service writes three requirements for its retry logic. S1 says every message is either stored in the buffer or retransmitted. S2 says the buffer is not used for this message. S3 says that if the message is stored, then it is retransmitted. The engineer needs to know whether all three requirements can be true at the same time.",
        ]}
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
        scenario={[
          "A visitor arrives on an island where every inhabitant is either a knight, who always tells the truth, or a knave, who always lies. The visitor meets two people, A and B. A points at both of them and says: 'We are both knaves.' The visitor must work out who is who without asking another question.",
        ]}
        given={["Knights always tell the truth; knaves always lie.", "A says: 'We are both knaves.'", "B says nothing."]}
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
        scenario={[
          "During a code review, one developer claims that the release rule 'if the tests pass, then we ship' is logically the same as 'either the tests do not pass or we ship'. Another developer is not convinced and asks for a truth table rather than an argument.",
        ]}
        given={["p = the tests pass.", "q = we ship.", "Claim: p → q is equivalent to ¬p ∨ q."]}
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
        scenario={[
          "A campus building uses a simple access rule: a student may enter the lab only if they have a valid badge AND a registered password. The security team is writing an audit message for students who are denied, so it needs the exact negation of the AND rule, not a vague sentence.",
        ]}
        given={["p = the student has a valid badge.", "q = the student has a registered password.", "Allow means p ∧ q; deny is its negation."]}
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
