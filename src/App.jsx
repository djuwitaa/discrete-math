import { useEffect, useRef, useState } from "react";
import FoundationsSection from "./components/w1/FoundationsSection";
import ApplicationsSection from "./components/w2/ApplicationsSection";
import EquivalencesSection from "./components/w2/EquivalencesSection";
import PuzzlesSection from "./components/w2/PuzzlesSection";
import PredicatesSection from "./components/w3/PredicatesSection";
import QuantifiersSection from "./components/w3/QuantifiersSection";
import QuantifierExamplesSection from "./components/w3/QuantifierExamplesSection";
import TranslationSection from "./components/w3/TranslationSection";
import NestedQuantifiersSection from "./components/w3/NestedQuantifiersSection";
import InferenceRulesSection from "./components/w4/InferenceRulesSection";
import BuildingArgumentsSection from "./components/w4/BuildingArgumentsSection";
import ProofMethodsSection from "./components/w4/ProofMethodsSection";
import TilingSection from "./components/w4/TilingSection";
import ChompSection from "./components/w4/ChompSection";
import SetsSection from "./components/w5/SetsSection";
import SetOperationsSection from "./components/w5/SetOperationsSection";
import FunctionsSection from "./components/w5/FunctionsSection";
import CartesianSection from "./components/w5/CartesianSection";
import SequencesSection from "./components/w5/SequencesSection";
import CountingRulesSection from "./components/w5/CountingRulesSection";
import InductionIdeaSection from "./components/w6/InductionIdeaSection";
import InductionProofsSection from "./components/w6/InductionProofsSection";
import InductionPracticeSection from "./components/w6/InductionPracticeSection";
import InductionCodeSection from "./components/w6/InductionCodeSection";
import StrongInductionSection from "./components/w7/StrongInductionSection";
import WellOrderingSection from "./components/w7/WellOrderingSection";
import RecursionSection from "./components/w7/RecursionSection";
import RecurrenceSection from "./components/w7/RecurrenceSection";
import CourseHeader from "./layout/CourseHeader";
import Week2Exercises from "./components/exercises/Week2Exercises";
import Week3Exercises from "./components/exercises/Week3Exercises";
import Week4QuantifierExercises from "./components/exercises/Week4QuantifierExercises";
import Week5NestedQuantifierExercises from "./components/exercises/Week5NestedQuantifierExercises";
import CourseSidebar from "./layout/CourseSidebar";
import WeekNavigation from "./layout/WeekNavigation";

const SECTIONS_BY_WEEK = {
  2: {
    defaultSection: "applications",
    nav: [
      { id: "applications", number: "01", label: "English, Requirements, Boolean Search" },
      { id: "puzzles", number: "02", label: "Logical Puzzles" },
    ],
    components: {
      applications: ApplicationsSection,
      puzzles: PuzzlesSection,
    },
  },
  3: {
    defaultSection: "equivalences",
    nav: [
      { id: "equivalences", number: "01", label: "Propositional Equivalences" },
      { id: "exercises", number: "02", label: "Worked Practice" },
    ],
    components: {
      equivalences: EquivalencesSection,
      exercises: Week2Exercises,
    },
  },
  4: {
    defaultSection: "predicates",
    nav: [
      { id: "predicates", number: "01", label: "Predicate Basics" },
      { id: "quantifiers", number: "02", label: "Quantifiers" },
      { id: "qexamples", number: "03", label: "Quantifier Examples" },
      { id: "translation", number: "04", label: "Predicate Translation" },
      { id: "qexercises", number: "05", label: "Quantifier Exercises" },
    ],
    components: {
      predicates: PredicatesSection,
      quantifiers: QuantifiersSection,
      qexamples: QuantifierExamplesSection,
      translation: TranslationSection,
      qexercises: Week4QuantifierExercises,
    },
  },
  5: {
    defaultSection: "nested",
    nav: [
      { id: "nested", number: "01", label: "Nested Quantifiers" },
      { id: "exercises", number: "02", label: "Nested Quantifier Exercises" },
    ],
    components: {
      nested: NestedQuantifiersSection,
      exercises: Week5NestedQuantifierExercises,
    },
  },
  6: {
    defaultSection: "rules",
    nav: [
      { id: "rules", number: "01", label: "Rules of Inference" },
      { id: "arguments", number: "02", label: "Rules of Inference Example" },
    ],
    components: {
      rules: InferenceRulesSection,
      arguments: BuildingArgumentsSection,
    },
  },
  7: {
    defaultSection: "proofs",
    nav: [
      { id: "proofs", number: "01", label: "Proof Methods" },
      { id: "tiling", number: "02", label: "Tiling" },
      { id: "chomp", number: "03", label: "Game of Chomp" },
    ],
    components: {
      proofs: ProofMethodsSection,
      tiling: TilingSection,
      chomp: ChompSection,
    },
  },
  8: {
    defaultSection: "sets",
    nav: [
      { id: "sets", number: "01", label: "Sets" },
      { id: "operations", number: "02", label: "Set Operations" },
      { id: "functions", number: "03", label: "Functions" },
      { id: "cartesian", number: "04", label: "Cartesian Products" },
      { id: "sequences", number: "05", label: "Sequences and Sums" },
      { id: "counting", number: "06", label: "Sum and Product Rules" },
    ],
    components: {
      sets: SetsSection,
      operations: SetOperationsSection,
      functions: FunctionsSection,
      cartesian: CartesianSection,
      sequences: SequencesSection,
      counting: CountingRulesSection,
    },
  },
  9: {
    defaultSection: "idea",
    nav: [
      { id: "idea", number: "01", label: "The Idea" },
      { id: "proofs", number: "02", label: "Step by Step Proofs" },
      { id: "practice", number: "03", label: "Practice Lab" },
      { id: "code", number: "04", label: "Induction in Code" },
    ],
    components: {
      idea: InductionIdeaSection,
      proofs: InductionProofsSection,
      practice: InductionPracticeSection,
      code: InductionCodeSection,
    },
  },
  10: {
    defaultSection: "strong",
    nav: [
      { id: "strong", number: "01", label: "Strong Induction" },
      { id: "wop", number: "02", label: "Well Ordering" },
      { id: "recursion", number: "03", label: "Recursion" },
      { id: "recurrence", number: "04", label: "Recurrence Relations" },
    ],
    components: {
      strong: StrongInductionSection,
      wop: WellOrderingSection,
      recursion: RecursionSection,
      recurrence: RecurrenceSection,
    },
  },
  11: {
    defaultSection: "workbook",
    nav: [{ id: "workbook", number: "01", label: "Predicate and Quantifier Workbook" }],
    components: { workbook: Week3Exercises },
  },
};

export default function App() {
  const [week, setWeek] = useState(1);
  const [stickyTopHeight, setStickyTopHeight] = useState(0);
  const stickyTopRef = useRef(null);
  const [sectionByWeek, setSectionByWeek] = useState({
    2: SECTIONS_BY_WEEK[2].defaultSection,
    3: SECTIONS_BY_WEEK[3].defaultSection,
    4: SECTIONS_BY_WEEK[4].defaultSection,
    5: SECTIONS_BY_WEEK[5].defaultSection,
    6: SECTIONS_BY_WEEK[6].defaultSection,
    7: SECTIONS_BY_WEEK[7].defaultSection,
    8: SECTIONS_BY_WEEK[8].defaultSection,
    9: SECTIONS_BY_WEEK[9].defaultSection,
    10: SECTIONS_BY_WEEK[10].defaultSection,
    11: SECTIONS_BY_WEEK[11].defaultSection,
  });

  const weekConfig = SECTIONS_BY_WEEK[week];
  const section = sectionByWeek[week];
  const ActiveComponent = weekConfig?.components[section];

  useEffect(() => {
    const stickyTop = stickyTopRef.current;
    if (!stickyTop) return undefined;

    const observer = new ResizeObserver(() => setStickyTopHeight(stickyTop.offsetHeight));
    observer.observe(stickyTop);
    return () => observer.disconnect();
  }, []);

  function handleSectionChange(nextSection) {
    setSectionByWeek((current) => ({ ...current, [week]: nextSection }));
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0714] text-[#F3F0FA]" style={{ fontFamily: "Rubik, Calibri, sans-serif" }}>
      <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Rubik:wght@400;500;600&display=swap');
            .font-heading { font-family: 'Poppins', Calibri, sans-serif; }
            .font-mono, code, pre, kbd { font-family: Consolas, monospace; }
            input, button, select, textarea { font-family: inherit; }
            .font-mono input, input.font-mono, select.font-mono { font-family: Consolas, monospace; }
            main p, main li, main h2, main h3 { overflow-wrap: anywhere; }
            main .max-w-2xl, main .max-w-3xl, main .max-w-4xl { max-width: none; }
            main button { min-height: 36px; }
            .scroll-thin { scrollbar-width: thin; }
          `}</style>

      <div ref={stickyTopRef} className="sticky top-0 z-30 bg-[#0A0714]">
        <CourseHeader week={week} />
        {weekConfig && <WeekNavigation sections={weekConfig.nav} activeSection={section} onSectionChange={handleSectionChange} />}
      </div>
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row">
        <CourseSidebar week={week} onWeekChange={setWeek} stickyTopHeight={stickyTopHeight} />
        <div className="min-w-0 flex-1">
          <main className="px-3 sm:px-5 lg:px-6 py-5 sm:py-8">
            {week === 1 ? <FoundationsSection /> : ActiveComponent ? <ActiveComponent /> : null}
          </main>
        </div>
      </div>
      <footer className="border-t border-[#211934] px-3 sm:px-5 lg:px-6 py-5 sm:py-6 text-center text-sm text-[#5B5470]">
        Created by Djuwita - 2026
      </footer>
    </div>
  );
}
