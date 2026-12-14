import { ExerciseItem, GroupTitle, SheetHeader, MiniTable } from "./ExerciseItem";

// Inference step table: shows each line of the argument, then the conclusion.
function ArgTable({ rows, conclusion, highlight = [] }) {
  return (
    <MiniTable
      headers={["Line", "Statement", "Reason"]}
      rows={[...rows, ["∴", conclusion, "conclusion"]]}
      highlight={highlight}
    />
  );
}

export default function Week6Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={6}
        title="Rules of Inference - Analytical Practice"
        intro="Every argument is written the way we solve it in class: identify the premises, name the rule, then state the conclusion. Watch out for the two famous fallacies that look valid but are not."
      />

      <GroupTitle>1. The valid rules</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Modus Ponens"
        scenario={[
          "You are standing at a window watching the street. A friend has written two rules on a sticky note: 'If it is raining, then the ground is wet' and 'It is raining.' The friend asks what follows, and you realise the argument has a name and a fixed shape.",
        ]}
        given={["p = 'it is raining'.", "p → q = 'if it is raining, then the ground is wet'.", "Observed: it is raining."]}
        asked={["What can you conclude?"]}
        steps={[
          { title: "Spot the shape", text: "We have an implication and its hypothesis is true. This is exactly Modus Ponens.", extra: <ArgTable rows={[["1", "p → q", "premise"], ["2", "p", "premise"]]} conclusion="q" highlight={[2]} /> },
          { title: "Apply Modus Ponens", formula: "p\np → q\n──────\n∴ q" },
        ]}
        answer="q: the ground is wet."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Modus Tollens"
        scenario={[
          "A student checks the grade portal and sees a failing final grade. The course rule says: 'If I study, then I pass.' The student did not pass, and now wants to know whether the rule lets them conclude that they did not study.",
        ]}
        given={["p → q = 'if I study, then I pass'.", "¬q = 'I did NOT pass'.", "The rule is known to be true."]}
        asked={["What can you conclude?"]}
        steps={[
          { title: "Spot the shape", text: "The conclusion of the implication is false, so its hypothesis must be false.", extra: <ArgTable rows={[["1", "p → q", "premise"], ["2", "¬q", "premise"]]} conclusion="¬p" highlight={[2]} /> },
          { title: "Apply Modus Tollens", formula: "p → q\n¬q\n──────\n∴ ¬p" },
        ]}
        answer="¬p: I did not study."
      />

      <ExerciseItem
        tag="QUESTION 3"
        title="Hypothetical Syllogism"
        scenario={[
          "A sports club has a weather plan with two linked rules. First: if it rains, the match is cancelled. Second: if the match is cancelled, everyone stays home. The coach wants one direct rule that goes from rain to staying home, without mentioning the cancellation in the middle.",
        ]}
        given={["p → q = 'if it rains, the match is cancelled'.", "q → r = 'if the match is cancelled, we stay home'."]}
        asked={["Combine the two implications into one."]}
        steps={[
          { title: "Chain them", text: "The conclusion of the first is the hypothesis of the second, so we can chain them.", extra: <ArgTable rows={[["1", "p → q", "premise"], ["2", "q → r", "premise"]]} conclusion="p → r" highlight={[2]} /> },
          { title: "Apply Hypothetical Syllogism", formula: "p → q\nq → r\n──────\n∴ p → r" },
        ]}
        answer="p → r: if it rains, we stay home."
      />

      <ExerciseItem
        tag="QUESTION 4"
        title="Disjunctive Syllogism"
        scenario={[
          "At a busy checkout counter, the card terminal is down. The cashier knows the payment must be by cash or by card, and the customer has just said it is not by cash. The cashier needs to complete the transaction using only the information on the receipt.",
        ]}
        given={["p ∨ q = 'the payment is by cash or by card'.", "¬p = 'it is NOT by cash'."]}
        asked={["What can you conclude?"]}
        steps={[
          { title: "Spot the shape", text: "One of the two options is ruled out, so the other must hold.", extra: <ArgTable rows={[["1", "p ∨ q", "premise"], ["2", "¬p", "premise"]]} conclusion="q" highlight={[2]} /> },
          { title: "Apply Disjunctive Syllogism", formula: "p ∨ q\n¬p\n──────\n∴ q" },
        ]}
        answer="q: the payment is by card."
      />

      <ExerciseItem
        tag="QUESTION 5"
        title="Resolution"
        scenario={[
          "A picnic planner has two weather advisories. The first says it will be sunny or rainy. The second says it will not be sunny or there will be wind. The planner wants a single conclusion that combines the two advisories without losing either possibility.",
        ]}
        given={["p ∨ q = 'it is sunny or rainy'.", "¬p ∨ r = 'it is not sunny or there is wind'."]}
        asked={["What can you conclude?"]}
        steps={[
          { title: "Spot the shape", text: "Two clauses share p and ¬p, so those cancel and the rest join with OR.", extra: <ArgTable rows={[["1", "p ∨ q", "premise"], ["2", "¬p ∨ r", "premise"]]} conclusion="q ∨ r" highlight={[2]} /> },
          { title: "Apply Resolution", formula: "p ∨ q\n¬p ∨ r\n──────\n∴ q ∨ r" },
        ]}
        answer="q ∨ r: it is rainy or there is wind."
      />

      <GroupTitle>2. The two fallacies (NOT valid)</GroupTitle>

      <ExerciseItem
        tag="QUESTION 6"
        title="Fallacy of affirming the conclusion"
        scenario={[
          "After a rainstorm, a friend sees that the sidewalk is wet and concludes: 'It must have rained.' You know the building's sprinkler also runs in the morning. The friend's argument has the right words but the wrong logical direction, and you need a counterexample to show why.",
        ]}
        given={["p → q = 'if it rains, the ground is wet'.", "q = 'the ground is wet'.", "The sprinkler is another possible cause."]}
        asked={["Is it valid to conclude p (it rained)? Why or why not?"]}
        steps={[
          { title: "Try the shape", text: "The hypothesis of the implication is NOT given — only its conclusion is. So we cannot work backwards.", extra: <ArgTable rows={[["1", "p → q", "premise"], ["2", "q", "premise (!!)"]]} conclusion="p  ✗" highlight={[2]} /> },
          { title: "Counterexample", text: "The ground could be wet because of a sprinkler, a hose, or a spilled drink — no rain needed.", formula: "q does NOT imply p." },
        ]}
        answer="INVALID. Affirming the conclusion (q) tells us nothing about p."
      />

      <ExerciseItem
        tag="QUESTION 7"
        title="Fallacy of denying the hypothesis"
        scenario={[
          "A student did not study for the quiz and now predicts confidently: 'I will fail.' The course rule says only that studying is sufficient to pass, not that it is necessary. The student's reasoning looks like Modus Tollens but is actually the reverse mistake.",
        ]}
        given={["p → q = 'if I study, I pass'.", "¬p = 'I did not study'.", "The rule says nothing about what happens without studying."]}
        asked={["Is it valid to conclude ¬q (I did not pass)?"]}
        steps={[
          { title: "Try the shape", text: "The rule only tells us what happens when I DO study. It says nothing about not studying.", extra: <ArgTable rows={[["1", "p → q", "premise"], ["2", "¬p", "premise (!!)"]]} conclusion="¬q  ✗" highlight={[2]} /> },
          { title: "Counterexample", text: "I might not study and still pass (maybe it is easy).", formula: "¬p does NOT imply ¬q." },
        ]}
        answer="INVALID. Denying the hypothesis (¬p) does not force ¬q."
      />

      <GroupTitle>3. Full argument analysis</GroupTitle>

      <ExerciseItem
        tag="QUESTION 8"
        title="Is the conclusion valid? Full check"
        scenario={[
          "A code review pipeline has two documented implications: if the program compiles, then it has no syntax errors; and if it has no syntax errors, then it runs. The build log confirms that the program compiles. The release manager wants to know whether 'the program runs' is a valid conclusion or an optimistic guess.",
        ]}
        given={["If the program compiles, then it has no syntax errors.", "If it has no syntax errors, then it runs.", "The program compiles."]}
        asked={["Determine whether we can validly conclude: \"the program runs\"."]}
        steps={[
          { title: "Translate", text: "Let p = compiles, q = no syntax errors, r = runs.", formula: "p → q,   q → r,   p" },
          { title: "Hypothetical Syllogism", text: "Chain the first two premises.", formula: "p → q, q → r  ∴  p → r" },
          { title: "Modus Ponens", text: "Now use the third premise p.", formula: "p, p → r  ∴  r" },
          { title: "Conclusion", extra: <ArgTable rows={[["1", "p → q", "premise"], ["2", "q → r", "premise"], ["3", "p", "premise"], ["4", "p → r", "hyp. syllogism (1, 2)"]]} conclusion="r  · modus ponens (3, 4)" highlight={[4]} /> },
        ]}
        answer="VALID. We conclude r: the program runs."
      />

      <ExerciseItem
        tag="QUESTION 9"
        title="Find the missing rule"
        scenario={[
          "A debate judge writes two premises on a scorecard: p or q, and not p. The debater concludes q. The judge does not want the answer, only the name of the single inference rule that makes the step legal, because the scorecard has a box labelled 'rule used'.",
        ]}
        given={["p ∨ q.", "¬p.", "Conclusion: q."]}
        asked={["Which single rule of inference justifies this conclusion?"]}
        steps={[
          { title: "Spot the shape", text: "A disjunction with one side negated — the other side must be true.", formula: "p ∨ q, ¬p  ∴  q" },
        ]}
        answer="Disjunctive Syllogism."
      />

      <ExerciseItem
        tag="QUESTION 10"
        title="Simplification and Conjunction"
        scenario={[
          "A weather app reports that it is cold and windy. A friend asks two questions: what can you conclude from that single report, and if you separately learn that it is cold and that it is windy, which rule lets you combine the two facts into one statement?",
        ]}
        given={["p ∧ q = 'it is cold AND windy'.", "p = it is cold; q = it is windy."]}
        asked={["(a) What follows by Simplification? (b) Given p and q separately, what rule joins them?"]}
        steps={[
          { title: "Simplification", text: "From a conjunction we may keep either part.", formula: "p ∧ q  ∴  p   (or ∴ q)" },
          { title: "Conjunction", text: "From two separate true statements we may join them with AND.", formula: "p, q  ∴  p ∧ q" },
        ]}
        answer="(a) p (or q). (b) Conjunction."
      />
    </div>
  );
}
