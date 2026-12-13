import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week11Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={11}
        title="Discrete Probability & Advanced Counting - Practice"
        intro="Every problem uses Given / Asked / Solution. Focus on defining the sample space, then applying the probability or counting rule."
      />

      <GroupTitle>1. Probability basics</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Two dice: probability of a sum of 9"
        given={["Two fair six-sided dice are rolled."]}
        asked={["Find P(sum = 9)."]}
        steps={[
          { title: "Sample space", text: "There are 36 equally likely ordered outcomes.", formula: "|S| = 6 × 6 = 36" },
          { title: "Favourable outcomes", text: "List the pairs that add to 9.", formula: "(3,6), (4,5), (5,4), (6,3) → 4 outcomes" },
          { title: "Probability", formula: "P(sum = 9) = 4/36 = 1/9" },
        ]}
        answer="P(sum = 9) = 4/36 = 1/9 ≈ 0.111."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Coin flips: at least one head"
        given={["A fair coin is flipped 3 times."]}
        asked={["Find P(at least one head)."]}
        steps={[
          { title: "Complement trick", text: "It is easier to count the opposite: no heads at all.", formula: "P(≥1 head) = 1 − P(no heads)" },
          { title: "No heads", text: "The only all-tails outcome is TTT.", formula: "P(no heads) = 1/8" },
          { title: "Result", formula: "P(≥1 head) = 1 − 1/8 = 7/8" },
        ]}
        answer="P(at least one head) = 7/8."
      />

      <ExerciseItem
        tag="QUESTION 3"
        title="Conditional probability"
        given={["A deck has 52 cards: 13 of each suit, 4 suits."]}
        asked={["P(heart | red card)."]}
        steps={[
          { title: "Definition", formula: "P(A | B) = P(A ∩ B) / P(B)" },
          { title: "Compute", text: "Red cards = 26 (hearts + diamonds). Hearts = 13, and every heart is red.", formula: "P(heart | red) = 13/26 = 1/2" },
        ]}
        answer="P(heart | red) = 13/26 = 1/2."
      />

      <GroupTitle>2. Bayes' theorem</GroupTitle>

      <ExerciseItem
        tag="QUESTION 4"
        title="Bayes: spam filter"
        given={["20% of all email is spam.", "A filter correctly marks 90% of spam as spam, and 5% of genuine mail as spam."]}
        asked={["If an email is marked spam, what is the probability it really is spam?"]}
        steps={[
          { title: "Label events", formula: "S = spam,  M = marked spam\nP(S) = 0.20,  P(M | S) = 0.90,  P(M | ¬S) = 0.05" },
          { title: "Total probability of being marked", formula: "P(M) = 0.90·0.20 + 0.05·0.80 = 0.18 + 0.04 = 0.22" },
          { title: "Bayes' formula", formula: "P(S | M) = P(M | S)·P(S) / P(M)\n= (0.90 · 0.20) / 0.22 = 0.18 / 0.22 ≈ 0.818" },
        ]}
        answer="P(spam | marked) ≈ 81.8%."
      />

      <ExerciseItem
        tag="QUESTION 5"
        title="Bayes: defective items"
        given={["Machine A makes 60% of items (2% defective), machine B makes 40% (5% defective)."]}
        asked={["If a random item is defective, what is the probability it came from machine A?"]}
        steps={[
          { title: "Label events", formula: "P(A) = 0.60,  P(B) = 0.40\nP(D | A) = 0.02,  P(D | B) = 0.05" },
          { title: "Total probability of defective", formula: "P(D) = 0.02·0.60 + 0.05·0.40 = 0.012 + 0.020 = 0.032" },
          { title: "Bayes' formula", formula: "P(A | D) = P(D | A)·P(A) / P(D)\n= (0.02 · 0.60) / 0.032 = 0.012 / 0.032 = 0.375" },
        ]}
        answer="P(machine A | defective) = 37.5%."
      />

      <GroupTitle>3. Advanced counting</GroupTitle>

      <ExerciseItem
        tag="QUESTION 6"
        title="Inclusion-exclusion"
        given={["A class of 100 students: 60 take math, 45 take programming, 15 take both."]}
        asked={["How many take math OR programming?"]}
        steps={[
          { title: "Formula", formula: "|M ∪ P| = |M| + |P| − |M ∩ P|" },
          { title: "Substitute", formula: "= 60 + 45 − 15 = 90" },
        ]}
        answer="90 students take math or programming."
      />

      <ExerciseItem
        tag="QUESTION 7"
        title="Expected value"
        given={["A game pays $10 with probability 1/4 and $0 otherwise."]}
        asked={["Find the expected payout."]}
        steps={[
          { title: "Definition", formula: "E[X] = Σ x · P(X = x)" },
          { title: "Compute", formula: "E[X] = 10·(1/4) + 0·(3/4) = 2.5" },
        ]}
        answer="Expected payout = $2.50."
      />

      <ExerciseItem
        tag="QUESTION 8"
        title="Combinations: committee"
        given={["10 people, choose a committee of 3."]}
        asked={["How many ways?"]}
        steps={[
          { title: "Order does not matter", formula: "C(10, 3) = 10! / (3! · 7!)" },
          { title: "Compute", formula: "= (10·9·8) / (3·2·1) = 720 / 6 = 120" },
        ]}
        answer="120 ways."
      />
    </div>
  );
}
