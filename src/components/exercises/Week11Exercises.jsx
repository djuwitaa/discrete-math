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
        scenario={[
          "At a board-game night, two dice are rolled and a player wins a token when the total is exactly 9. Before betting, the group wants the real probability rather than a guess. The key is to treat the two dice as ordered pairs, so (3,6) and (6,3) are different outcomes.",
        ]}
        given={["Two fair six-sided dice are rolled.", "Each die has faces 1–6, and the outcomes are ordered pairs."]}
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
        scenario={[
          "A friend offers a bet: flip a fair coin three times, and they pay if at least one flip is heads. Counting the winning outcomes one by one is tedious and easy to get wrong, so the class looks for the complement instead — the single outcome with no heads at all.",
        ]}
        given={["A fair coin is flipped 3 times.", "Each flip is independent with P(H) = P(T) = 1/2."]}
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
        scenario={[
          "A card trick begins with the magician announcing that the card drawn is red. A spectator then wonders aloud how likely it is to be a heart, given that information. This is a conditional probability question: the sample space has shrunk to the red cards only.",
        ]}
        given={["A deck has 52 cards: 13 of each suit, 4 suits.", "Red cards are hearts and diamonds (26 in total)."]}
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
        scenario={[
          "An IT team is tuning a spam filter before rolling it out. Only one email in five is actually spam, but the filter flags 90% of spam correctly and also flags 5% of genuine mail by mistake. A user receives an email in the spam folder and asks: how likely is it that this really is spam?",
        ]}
        given={["20% of all email is spam.", "A filter correctly marks 90% of spam as spam, and 5% of genuine mail as spam.", "Events: S = spam, M = marked as spam."]}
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
        scenario={[
          "A quality engineer finds a defective item on the production line and wants to know which machine made it. Machine A produces most of the output but has a low defect rate; machine B produces less but is twice as error-prone. Bayes' theorem combines the production shares with the defect rates to reverse the conditional.",
        ]}
        given={["Machine A makes 60% of items (2% defective), machine B makes 40% (5% defective).", "Events: A, B = machine; D = defective."]}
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
        scenario={[
          "A course coordinator is preparing a room for a joint session and needs the number of students taking math or programming. Simply adding 60 and 45 double-counts the students who take both, so the overlap must be subtracted once to get the true union.",
        ]}
        given={["A class of 100 students: 60 take math, 45 take programming, 15 take both.", "M = set taking math, P = set taking programming."]}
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
        scenario={[
          "A carnival stall charges a small fee to play: a wheel pays $10 with probability 1/4 and nothing otherwise. Before deciding whether the stall is profitable, the operator needs the long-run average payout per play, which is exactly the expected value of the payout.",
        ]}
        given={["A game pays $10 with probability 1/4 and $0 otherwise.", "X = payout in dollars."]}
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
        scenario={[
          "A student club has 10 members and must send 3 of them to a conference. The president starts listing orderings, but the secretary points out that {Ana, Budi, Citra} is the same delegation as {Citra, Ana, Budi}. Since order does not matter, the count is a combination rather than a permutation.",
        ]}
        given={["10 people, choose a committee of 3.", "Order within the committee does not matter."]}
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
