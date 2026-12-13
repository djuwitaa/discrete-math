const WEEK_HEADINGS = {
  1: "WEEK 1 - PROPOSITIONAL LOGIC",
  2: "WEEK 2 - APPLICATIONS OF PROPOSITIONAL LOGIC",
  3: "WEEK 3 - PROPOSITIONAL LOGIC EQUIVALENCES",
  4: "WEEK 4 - PREDICATES AND QUANTIFIERS",
  5: "WEEK 5 - NESTED QUANTIFIERS",
  6: "WEEK 6 - RULES OF INFERENCE",
  7: "WEEK 7 - PROOF AND PROOF METHODS",
  8: "WEEK 8 - MID EXAM",
  9: "WEEK 9 - SETS, FUNCTIONS, SEQUENCES AND SUMS",
  10: "WEEK 10 - NUMBER THEORY AND COUNTING",
  11: "WEEK 11 - DISCRETE PROBABILITY AND ADVANCED COUNTING TECHNIQUES",
  12: "WEEK 12 - RELATIONS AND ITS PROPERTIES",
  13: "WEEK 13 - GRAPHS",
  14: "WEEK 14 - TREES",
  15: "WEEK 15 - FINAL EXAM",
};

export default function CourseHeader({ week }) {
  const heading = WEEK_HEADINGS[week] ?? `WEEK ${week} - COMING SOON`;
  return (
    <header className="border-b border-[#211934] px-3 sm:px-5 lg:px-6 py-6 md:py-8">
      <div className="max-w-screen-2xl mx-auto">
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight">{heading}</h1>
      </div>
    </header>
  );
}
