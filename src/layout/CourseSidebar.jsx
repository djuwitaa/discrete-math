const WEEK_LABELS = {
  1: "Propositional Logic",
  2: "Applications of Propositional Logic",
  3: "Propositional Logic Equivalences",
  4: "Predicates and Quantifiers",
  5: "Nested Quantifiers",
  6: "Rules of Inference",
  7: "Proof and Proof Methods",
  8: "Mid Exam",
  9: "Sets, Functions, Sequences and Sums",
  10: "Number Theory and Counting",
  11: "Discrete Probability & Advanced Counting Techniques",
  12: "Relations and Its Properties",
  13: "Graphs",
  14: "Trees",
  15: "Final Exam",
};

const WEEKS = Array.from({ length: 15 }, (_, index) => {
  const number = index + 1;
  return {
    number,
    label: WEEK_LABELS[number] ?? `Week ${number}`,
    available: Boolean(WEEK_LABELS[number]),
  };
});

export default function CourseSidebar({ week, onWeekChange, stickyTopHeight }) {
  return (
    <aside
      style={{ top: `${stickyTopHeight}px`, maxHeight: `calc(100vh - ${stickyTopHeight}px)` }}
      className="sticky z-20 bg-[#0A0714] md:sticky md:self-start md:w-60 md:shrink-0 md:overflow-y-auto border-b md:border-b-0 md:border-r border-[#211934] px-3 py-3 md:p-3 md:py-5"
    >
      <p className="hidden md:block font-mono text-[11px] text-[#5B5470] px-3 mb-2">COURSE ROADMAP</p>
      <div className="flex md:flex-col overflow-x-auto md:overflow-visible gap-2 md:gap-1 scroll-thin">
        {WEEKS.map((item) => (
          <button
            key={item.number}
            disabled={!item.available}
            onClick={() => item.available && onWeekChange(item.number)}
            className={`shrink-0 md:shrink md:w-full flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-left text-xs md:text-sm whitespace-nowrap md:whitespace-normal transition ${
              week === item.number
                ? "bg-[#1D1530] text-white border border-[#7C3AED]"
                : item.available
                  ? "text-[#9C93B3] hover:bg-[#130E20] hover:text-[#E4D9FF]"
                  : "text-[#4A435B] cursor-not-allowed"
            }`}
          >
            <span className="font-mono text-xs">{String(item.number).padStart(2, "0")}</span>
            <span>{item.label}</span>
            {!item.available && <span className="ml-auto text-[10px]">SOON</span>}
          </button>
        ))}
      </div>
    </aside>
  );
}
