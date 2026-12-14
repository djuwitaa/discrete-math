import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week4QuantifierExercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={4}
        title="Quantifier Exercises"
        intro="Each question includes the given information, what to find, and a worked solution. Try each translation before opening the answer."
      />

      <GroupTitle>1. Translate and negate</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Translate each statement, then negate it"
        scenario={[
          "A wildlife park guide is preparing a weekend quiz about animals. Each of the five claims on the quiz sounds obvious, but the guide wants the answer key to show both the quantified statement and its exact negation, so that a visitor who disagrees can name the counterexample instead of arguing about wording.",
        ]}
        given={["Domain: all animals.", "Dog(x): x is a dog; Fleas(x): x has fleas.", "Horse(x): x is a horse; Add(x): x can add.", "Koala(x): x is a koala; Climb(x): x can climb.", "Monkey(x): x is a monkey; French(x): x can speak French.", "Pig(x): x is a pig; Swim(x): x can swim; Catch(x): x can catch fish."]}
        asked={["Write each statement with quantifiers.", "Negate it so no negation is to the left of a quantifier.", "Write the negation in simple English."]}
        steps={[
          { title: "a) All dogs have fleas", text: "A universal statement about dogs uses an implication: if x is a dog, then x has fleas.", formula: "Statement: ∀x (Dog(x) → Fleas(x))\nNegation:  ∃x (Dog(x) ∧ ¬Fleas(x))\nEnglish:    At least one dog has no fleas." },
          { title: "b) There is a horse that can add", text: "An existential statement uses AND to require both properties of the same horse.", formula: "Statement: ∃x (Horse(x) ∧ Add(x))\nNegation:  ∀x (Horse(x) → ¬Add(x))\nEnglish:    No horse can add." },
          { title: "c) Every koala can climb", formula: "Statement: ∀x (Koala(x) → Climb(x))\nNegation:  ∃x (Koala(x) ∧ ¬Climb(x))\nEnglish:    There is a koala that cannot climb." },
          { title: "d) No monkey can speak French", text: "Rewrite the statement as every monkey not speaking French, then negate it.", formula: "Statement: ∀x (Monkey(x) → ¬French(x))\nNegation:  ∃x (Monkey(x) ∧ French(x))\nEnglish:    Some monkey can speak French." },
          { title: "e) A pig can swim and catch fish", formula: "Statement: ∃x (Pig(x) ∧ Swim(x) ∧ Catch(x))\nNegation:  ∀x (Pig(x) → (¬Swim(x) ∨ ¬Catch(x)))\nEnglish:    Every pig either cannot swim or cannot catch fish (or both)." },
        ]}
        answer="The negations are shown for a) to e). Notice that negating ∀ changes it to ∃, and negating ∃ changes it to ∀."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Negate without using the negation symbol"
        scenario={[
          "A math tutor writes six true statements about real numbers on a whiteboard and asks a student to negate each one without writing a negation symbol. The student keeps forgetting that the inequality must flip as well as the quantifier, so the tutor asks for a fully written chain for every item.",
        ]}
        given={["Domain: real numbers.", "To negate a quantified statement, switch ∀ and ∃, then negate the condition. For inequalities, > becomes ≤, ≥ becomes <, and OR becomes AND."]}
        asked={["Write each negation without using ¬ in the final expression."]}
        steps={[
          { title: "a) ∀x (x > 1)", formula: "¬∀x (x > 1) ≡ ∃x (x ≤ 1)" },
          { title: "b) ∀x (x ≤ 2)", formula: "¬∀x (x ≤ 2) ≡ ∃x (x > 2)" },
          { title: "c) ∃x (x ≥ 4)", formula: "¬∃x (x ≥ 4) ≡ ∀x (x < 4)" },
          { title: "d) ∃x (x < 0)", formula: "¬∃x (x < 0) ≡ ∀x (x ≥ 0)" },
          { title: "e) ∀x ((x < -1) ∨ (x > 2))", text: "Switch ∀ to ∃, then apply De Morgan's law and negate both inequalities.", formula: "∃x ((x ≥ -1) ∧ (x ≤ 2))" },
          { title: "f) ∃x ((x < 4) ∨ (x > 7))", text: "Switch ∃ to ∀, then negate the OR and both inequalities.", formula: "∀x ((x ≥ 4) ∧ (x ≤ 7))" },
        ]}
        answer="a) ∃x(x ≤ 1)   b) ∃x(x > 2)   c) ∀x(x < 4)   d) ∀x(x ≥ 0)   e) ∃x((x ≥ -1) ∧ (x ≤ 2))   f) ∀x((x ≥ 4) ∧ (x ≤ 7))"
      />

      <GroupTitle>2. Apply quantifiers to systems</GroupTitle>

      <ExerciseItem
        tag="QUESTION 3"
        title="Translate system specifications into logic"
        scenario={[
          "A site reliability engineer is converting four informal runbook warnings into logic. The warnings mention low disk space, file-system errors, a logged-in user, and video delivery requirements. The engineer needs precise formulas because an automated policy checker will reject any rule that is ambiguous.",
        ]}
        given={["Use predicates, quantifiers, and logical connectives.", "Facts with no variable, such as a disk-space condition, can be represented by a proposition letter."]}
        asked={["Translate specifications a) to d). Define each predicate or proposition you use."]}
        steps={[
          { title: "a) Low disk space sends a warning to every user", text: "Let L be the low-space condition. Warned(u) means user u receives a warning.", formula: "L: less than 30 MB is free\nWarned(u): user u receives a warning\nL → ∀u Warned(u)" },
          { title: "b) Errors prevent opening directories and closing files", text: "Use a universal quantifier with a type restriction for directories and files.", formula: "E: system errors have been detected\nDir(x): x is a directory   File(x): x is a file\nOpen(x): x can be opened   Close(x): x can be closed\nE → (∀x (Dir(x) → ¬Open(x)) ∧ ∀x (File(x) → ¬Close(x)))" },
          { title: "c) A logged-in user prevents backup", text: "Let Backup mean that the file system can be backed up. If any user is logged in, Backup must be false.", formula: "LoggedOn(x): user x is logged in\nBackup: the file system can be backed up\n(∃x LoggedOn(x)) → ¬Backup" },
          { title: "d) Video on demand needs memory and connection speed", text: "Both requirements form the condition. Delivery is the result.", formula: "M: at least 8 MB of memory is available\nS: connection speed is at least 56 kbps\nV: video on demand can be delivered\n(M ∧ S) → V" },
        ]}
        answer="a) L → ∀u Warned(u)   b) E → (∀x(Dir(x) → ¬Open(x)) ∧ ∀x(File(x) → ¬Close(x)))   c) (∃x LoggedOn(x)) → ¬Backup   d) (M ∧ S) → V"
      />

      <ExerciseItem
        tag="QUESTION 4"
        title="Translate system formulas into English"
        scenario={[
          "A monitoring dashboard labels each system with one of four states: open, malfunctioning, diagnostic, available, or working. During an incident review, the team reads five formulas aloud to decide which systems need attention. Two formulas differ only in the position of the quantifier, so the team must explain the difference carefully.",
        ]}
        given={['S(x, y): "system x is in state y".', "x ranges over all systems. y ranges over all possible states."]}
        asked={["Write each formula as an English sentence."]}
        steps={[
          { title: "a) ∃x S(x, open)", text: "∃ means at least one system exists.", formula: "At least one system is open." },
          { title: "b) ∀x (S(x, malfunctioning) ∨ S(x, diagnostic))", text: "The OR is inclusive, so a system may satisfy either state or both.", formula: "Every system is malfunctioning or in the diagnostic state." },
          { title: "c) ∃x S(x, open) ∨ ∃x S(x, diagnostic)", text: "The two existential quantifiers are independent. They may refer to different systems.", formula: "Some system is open, or some system is in the diagnostic state." },
          { title: "d) ∃x ¬S(x, available)", formula: "At least one system is not available." },
          { title: "e) ∀x ¬S(x, working)", formula: "No system is working." },
        ]}
        answer="a) At least one system is open. b) Every system is malfunctioning or in the diagnostic state. c) Some system is open, or some system is in the diagnostic state. d) At least one system is unavailable. e) No system is working."
      />

      <GroupTitle>3. Prove an equivalence with an existential quantifier</GroupTitle>

      <ExerciseItem
        tag="QUESTION 5"
        title="Show that ∃x(P(x) ∨ Q(x)) ≡ ∃xP(x) ∨ ∃xQ(x)"
        scenario={[
          "A proof study group is preparing for an oral exam. The examiner asks whether the existential quantifier can be moved inside a disjunction, and the group must prove the answer in both directions rather than simply assert it. They write the proof as a chain of implications with explicit witnesses.",
        ]}
        given={["P(x) and Q(x) are predicates over the same nonempty domain.", "Two statements are equivalent if each implies the other."]}
        asked={["Prove the equivalence in both directions."]}
        steps={[
          { title: "Direction 1: left side implies right side", text: "Assume ∃x(P(x) ∨ Q(x)). Then some element c satisfies P(c) ∨ Q(c). If P(c) is true, ∃xP(x) is true. If Q(c) is true, ∃xQ(x) is true. Either way, the right side is true.", formula: "∃x(P(x) ∨ Q(x)) → (∃xP(x) ∨ ∃xQ(x))" },
          { title: "Direction 2: right side implies left side", text: "If ∃xP(x), choose a witness a. Then P(a) ∨ Q(a) is true, so the left side is true. If ∃xQ(x), its witness also makes P(x) ∨ Q(x) true.", formula: "(∃xP(x) ∨ ∃xQ(x)) → ∃x(P(x) ∨ Q(x))" },
          { title: "Conclude", text: "Each side implies the other, so they have the same truth value for every interpretation of P and Q." },
        ]}
        answer="∃x(P(x) ∨ Q(x)) ≡ ∃xP(x) ∨ ∃xQ(x). The existential quantifier distributes over OR."
      />
    </div>
  );
}