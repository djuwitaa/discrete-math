import { ExerciseItem, GroupTitle, SheetHeader } from "./ExerciseItem";

export default function Week9Exercises() {
  return (
    <div className="space-y-6">
      <SheetHeader
        week={9}
        title="Sets, Functions, Sequences & Sums - Practice"
        intro="Each problem follows the Given / Asked / Solution format. Work through the membership, operations, functions, and summations one step at a time."
      />

      <GroupTitle>1. Sets and set operations</GroupTitle>

      <ExerciseItem
        tag="QUESTION 1"
        title="Membership and subsets"
        given={["Universal set U = {1, 2, 3, 4, 5, 6, 7, 8}.", "A = {1, 2, 3, 4},  B = {3, 4, 5, 6}."]}
        asked={["(a) Is 5 ∈ A? (b) Is 3 ∈ A ∩ B? (c) Is A ⊆ U? (d) Is B ⊆ A?"]}
        steps={[
          { title: "Check each", text: "Membership means the element is in the set. Subset means every element of the first set is in the second.", formula: "5 ∉ A (A has 1,2,3,4)\n3 ∈ A ∩ B (it is in both)\nA ⊆ U (all of A is inside U)\nB ⊄ A (5 and 6 are in B but not A)" },
        ]}
        answer="(a) No. (b) Yes. (c) Yes. (d) No."
      />

      <ExerciseItem
        tag="QUESTION 2"
        title="Power set"
        given={["S = {a, b}."]}
        asked={["List the power set P(S). How many subsets does S have?"]}
        steps={[
          { title: "All subsets", text: "Include the empty set, every singleton, and the full set.", formula: "P(S) = {∅, {a}, {b}, {a, b}}" },
          { title: "Size", text: "A set with n elements has 2ⁿ subsets.", formula: "n = 2  →  |P(S)| = 2² = 4" },
        ]}
        answer="P(S) = {∅, {a}, {b}, {a, b}}; 4 subsets."
      />

      <ExerciseItem
        tag="QUESTION 3"
        title="Union, intersection, difference, complement"
        given={["U = {1, 2, 3, 4, 5, 6, 7, 8}.", "A = {1, 2, 3, 4},  B = {3, 4, 5, 6}."]}
        asked={["Find A ∪ B, A ∩ B, A − B, and the complement Ā."]}
        steps={[
          { title: "Union A ∪ B", text: "Everything in A or B (or both), no repeats.", formula: "A ∪ B = {1, 2, 3, 4, 5, 6}" },
          { title: "Intersection A ∩ B", text: "Everything in both.", formula: "A ∩ B = {3, 4}" },
          { title: "Difference A − B", text: "In A but not in B.", formula: "A − B = {1, 2}" },
          { title: "Complement Ā", text: "In U but not in A.", formula: "Ā = U − A = {5, 6, 7, 8}" },
        ]}
        answer="A ∪ B = {1,2,3,4,5,6};  A ∩ B = {3,4};  A − B = {1,2};  Ā = {5,6,7,8}."
      />

      <ExerciseItem
        tag="QUESTION 4"
        title="Cartesian product and its size"
        given={["A = {1, 2},  B = {x, y, z}."]}
        asked={["List A × B and find |A × B|."]}
        steps={[
          { title: "Ordered pairs", text: "Each element of A is paired with each element of B.", formula: "A × B = {(1,x), (1,y), (1,z), (2,x), (2,y), (2,z)}" },
          { title: "Size", text: "The product rule: |A × B| = |A| × |B|.", formula: "2 × 3 = 6" },
        ]}
        answer="6 ordered pairs (listed above)."
      />

      <GroupTitle>2. Functions</GroupTitle>

      <ExerciseItem
        tag="QUESTION 5"
        title="Injective, surjective, bijective"
        given={["f : {a, b, c} → {1, 2, 3, 4} with f(a)=1, f(b)=2, f(c)=3.", "g : {a, b, c} → {1, 2} with g(a)=1, g(b)=2, g(c)=1."]}
        asked={["Classify each function as injective, surjective, and/or bijective."]}
        steps={[
          { title: "f is injective (one-to-one)", text: "Different inputs give different outputs (1, 2, 3 are all distinct).", formula: "f(a) ≠ f(b) ≠ f(c) → injective ✓" },
          { title: "f is NOT surjective (onto)", text: "The codomain has 4, but 4 is never hit.", formula: "range(f) = {1, 2, 3} ≠ {1, 2, 3, 4} → not onto" },
          { title: "g is surjective but not injective", text: "g hits both 1 and 2 (onto), but a and c both map to 1 (not one-to-one).", formula: "g(a)=g(c)=1 → not injective\nrange(g)={1,2} = codomain → surjective ✓" },
        ]}
        answer="f: injective only.  g: surjective only.  Neither is bijective."
      />

      <ExerciseItem
        tag="QUESTION 6"
        title="Function composition"
        given={["f(x) = 2x,  g(x) = x + 3."]}
        asked={["Find (f ∘ g)(x) and (g ∘ f)(x). Are they equal?"]}
        steps={[
          { title: "(f ∘ g)(x)", text: "Apply g first, then f.", formula: "(f ∘ g)(x) = f(g(x)) = f(x + 3) = 2(x + 3) = 2x + 6" },
          { title: "(g ∘ f)(x)", text: "Apply f first, then g.", formula: "(g ∘ f)(x) = g(f(x)) = g(2x) = 2x + 3" },
          { title: "Compare", text: "Composition is not commutative.", formula: "2x + 6 ≠ 2x + 3 → not equal" },
        ]}
        answer="(f ∘ g)(x) = 2x + 6;  (g ∘ f)(x) = 2x + 3; they are NOT equal."
      />

      <GroupTitle>3. Sequences and summations</GroupTitle>

      <ExerciseItem
        tag="QUESTION 7"
        title="Recurrence relation"
        given={["a₁ = 3,  and  aₙ = aₙ₋₁ + 2 for n ≥ 2."]}
        asked={["Find a₂, a₃, a₄, a₅."]}
        steps={[
          { title: "Unroll the recurrence", text: "Each term is the previous term plus 2.", formula: "a₂ = 3 + 2 = 5\na₃ = 5 + 2 = 7\na₄ = 7 + 2 = 9\na₅ = 9 + 2 = 11" },
        ]}
        answer="3, 5, 7, 9, 11 (an arithmetic sequence)."
      />

      <ExerciseItem
        tag="QUESTION 8"
        title="Summation notation"
        given={["The sums below."]}
        asked={["Evaluate: (a) Σₖ₌₁⁵ k,  (b) Σⱼ₌₁⁴ j²,  (c) Σᵢ₌₁³ (2i + 1)."]}
        steps={[
          { title: "(a) Sum of first 5", formula: "1 + 2 + 3 + 4 + 5 = 15" },
          { title: "(b) Sum of squares", formula: "1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30" },
          { title: "(c) Sum of odd terms", formula: "3 + 5 + 7 = 15" },
        ]}
        answer="(a) 15, (b) 30, (c) 15."
      />

      <ExerciseItem
        tag="QUESTION 9"
        title="Cardinality of a union"
        given={["|A| = 20, |B| = 15, |A ∩ B| = 5."]}
        asked={["Find |A ∪ B|."]}
        steps={[
          { title: "Inclusion-Exclusion", text: "Add the sizes, then subtract the overlap so it is not counted twice.", formula: "|A ∪ B| = |A| + |B| − |A ∩ B| = 20 + 15 − 5 = 30" },
        ]}
        answer="|A ∪ B| = 30."
      />
    </div>
  );
}
