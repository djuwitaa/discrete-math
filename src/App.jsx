import { useEffect, useRef, useState } from "react";
import FoundationsSection from "./components/w1/FoundationsSection";
import ApplicationsSection from "./components/w2/ApplicationsSection";
import PuzzlesSection from "./components/w2/PuzzlesSection";
import EquivalencesSection from "./components/w3/EquivalencesSection";
import PredicatesSection from "./components/w4/PredicatesSection";
import QuantifiersSection from "./components/w4/QuantifiersSection";
import QuantifierExamplesSection from "./components/w4/QuantifierExamplesSection";
import TranslationSection from "./components/w4/TranslationSection";
import NestedQuantifiersSection from "./components/w5/NestedQuantifiersSection";
import InferenceRulesSection from "./components/w6/InferenceRulesSection";
import BuildingArgumentsSection from "./components/w6/BuildingArgumentsSection";
import ProofBasicsSection from "./components/w7/ProofBasicsSection";
import DirectProofSection from "./components/w7/DirectProofSection";
import ContrapositionSection from "./components/w7/ContrapositionSection";
import ContradictionSection from "./components/w7/ContradictionSection";
import ExistenceSection from "./components/w7/ExistenceSection";
import CasesSection from "./components/w7/CasesSection";
import ExhaustionSection from "./components/w7/ExhaustionSection";
import InductionSection from "./components/w7/InductionSection";
import StrongInductionSection from "./components/w7/StrongInductionSection";
import RecursionSection from "./components/w7/RecursionSection";
import MidExamSection from "./components/w8/MidExamSection";
import SetsSection from "./components/w9/SetsSection";
import SetOperationsSection from "./components/w9/SetOperationsSection";
import FunctionsSection from "./components/w9/FunctionsSection";
import SequencesSection from "./components/w9/SequencesSection";
import RelationsSection from "./components/w9/RelationsSection";
import OverviewSection from "./components/w10/OverviewSection";
import DivisibilitySection from "./components/w10/DivisibilitySection";
import GcdLcmSection from "./components/w10/GcdLcmSection";
import ModularSection from "./components/w10/ModularSection";
import CountingSection from "./components/w10/CountingSection";
import PigeonholeSection from "./components/w10/PigeonholeSection";
import PermCombSection from "./components/w10/PermCombSection";
import ExercisesSection from "./components/w10/ExercisesSection";
import W11OverviewSection from "./components/w11/OverviewSection";
import ProbabilitySection from "./components/w11/ProbabilitySection";
import ProbabilityRulesSection from "./components/w11/ProbabilityRulesSection";
import BayesSection from "./components/w11/BayesSection";
import W11CountingSection from "./components/w11/CountingSection";
import InclusionSection from "./components/w11/InclusionSection";
import W12OverviewSection from "./components/w12/OverviewSection";
import RelationViewsSection from "./components/w12/RelationViewsSection";
import PropertiesSection from "./components/w12/PropertiesSection";
import W13OverviewSection from "./components/w13/OverviewSection";
import VocabularySection from "./components/w13/VocabularySection";
import StorageSection from "./components/w13/StorageSection";
import ConnectivitySection from "./components/w13/ConnectivitySection";
import EulerHamiltonSection from "./components/w13/EulerHamiltonSection";
import ShortestPathSection from "./components/w13/ShortestPathSection";
import PlanarSection from "./components/w13/PlanarSection";
import W14OverviewSection from "./components/w14/OverviewSection";
import TreeApplicationsSection from "./components/w14/ApplicationsSection";
import TraversalSection from "./components/w14/TraversalSection";
import SpanningSection from "./components/w14/SpanningSection";
import MstSection from "./components/w14/MstSection";
import QuizSection from "./components/w14/QuizSection";
import FinalExamSection from "./components/w16/FinalExamSection";
import CourseHeader from "./layout/CourseHeader";
import Week2Exercises from "./components/exercises/Week2Exercises";
import Week3Exercises from "./components/exercises/Week3Exercises";
import Week4QuantifierExercises from "./components/exercises/Week4QuantifierExercises";
import Week5NestedQuantifierExercises from "./components/exercises/Week5NestedQuantifierExercises";
import Week6Exercises from "./components/exercises/Week6Exercises";
import Week9Exercises from "./components/exercises/Week9Exercises";
import Week7Exercises from "./components/exercises/Week7Exercises";
import Week11Exercises from "./components/exercises/Week11Exercises";
import Week14Exercises from "./components/exercises/Week14Exercises";
import Week1Exercises from "./components/exercises/Week1Exercises";
import CourseSidebar from "./layout/CourseSidebar";
import WeekNavigation from "./layout/WeekNavigation";

const SECTIONS_BY_WEEK = {
  1: {
    defaultSection: "foundations",
    nav: [
      { id: "foundations", number: "01", label: "Propositional Logic" },
      { id: "exercises", number: "02", label: "Exercises" },
    ],
    components: {
      foundations: FoundationsSection,
      exercises: Week1Exercises,
    },
  },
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
      { id: "workbook", number: "06", label: "Workbook" },
    ],
    components: {
      predicates: PredicatesSection,
      quantifiers: QuantifiersSection,
      qexamples: QuantifierExamplesSection,
      translation: TranslationSection,
      qexercises: Week4QuantifierExercises,
      workbook: Week3Exercises,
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
      { id: "exercises", number: "03", label: "Inference Exercises" },
    ],
    components: {
      rules: InferenceRulesSection,
      arguments: BuildingArgumentsSection,
      exercises: Week6Exercises,
    },
  },
  7: {
    defaultSection: "basics",
    nav: [
      { id: "basics", number: "01", label: "Proof Basics" },
      { id: "direct", number: "02", label: "Direct Proof" },
      { id: "contra", number: "03", label: "Contraposition" },
      { id: "contradiction", number: "04", label: "Contradiction" },
      { id: "existence", number: "05", label: "Existence" },
      { id: "cases", number: "06", label: "Cases" },
      { id: "induction", number: "07", label: "Induction" },
      { id: "strong", number: "08", label: "Strong Induction" },
      { id: "exhaustion", number: "09", label: "Exhaustion" },
      { id: "recursion", number: "10", label: "Recursion" },
      { id: "exercises", number: "11", label: "Proof Exercises" },
    ],
    components: {
      basics: ProofBasicsSection,
      direct: DirectProofSection,
      contra: ContrapositionSection,
      contradiction: ContradictionSection,
      existence: ExistenceSection,
      cases: CasesSection,
      induction: InductionSection,
      strong: StrongInductionSection,
      exhaustion: ExhaustionSection,
      recursion: RecursionSection,
      exercises: Week7Exercises,
    },
  },
  8: {
    defaultSection: "fun",
    nav: [{ id: "fun", number: "01", label: "Mid Exam" }],
    components: { fun: MidExamSection },
  },
  9: {
    defaultSection: "sets",
    nav: [
      { id: "sets", number: "01", label: "Sets" },
      { id: "relations", number: "02", label: "Relations" },
      { id: "operations", number: "03", label: "Set Operations" },
      { id: "functions", number: "04", label: "Functions" },
      { id: "sequences", number: "05", label: "Sequences & Sums" },
      { id: "exercises", number: "06", label: "Exercises" },
    ],
    components: {
      sets: SetsSection,
      relations: RelationsSection,
      operations: SetOperationsSection,
      functions: FunctionsSection,
      sequences: SequencesSection,
      exercises: Week9Exercises,
    },
  },
  10: {
    defaultSection: "overview",
    nav: [
      { id: "overview", number: "01", label: "Overview" },
      { id: "divisibility", number: "02", label: "Divisibility & Primes" },
      { id: "gcdlcm", number: "03", label: "GCD & LCM" },
      { id: "modular", number: "04", label: "Modular Arithmetic" },
      { id: "counting", number: "05", label: "Sum & Product Rules" },
      { id: "pigeonhole", number: "06", label: "Pigeonhole" },
      { id: "permcomb", number: "07", label: "Permutations & Combinations" },
      { id: "exercises", number: "08", label: "Exercises" },
    ],
    components: {
      overview: OverviewSection,
      divisibility: DivisibilitySection,
      gcdlcm: GcdLcmSection,
      modular: ModularSection,
      counting: CountingSection,
      pigeonhole: PigeonholeSection,
      permcomb: PermCombSection,
      exercises: ExercisesSection,
    },
  },
  11: {
    defaultSection: "overview",
    nav: [
      { id: "overview", number: "01", label: "Overview" },
      { id: "probability", number: "02", label: "Probability Basics" },
      { id: "rules", number: "03", label: "Probability Rules" },
      { id: "bayes", number: "04", label: "Bayes' Theorem" },
      { id: "counting", number: "05", label: "Advanced Counting" },
      { id: "inclusion", number: "06", label: "Inclusion-Exclusion" },
      { id: "exercises", number: "07", label: "Exercises" },
    ],
    components: {
      overview: W11OverviewSection,
      probability: ProbabilitySection,
      rules: ProbabilityRulesSection,
      bayes: BayesSection,
      counting: W11CountingSection,
      inclusion: InclusionSection,
      exercises: Week11Exercises,
    },
  },
  12: {
    defaultSection: "overview",
    nav: [
      { id: "overview", number: "01", label: "Overview" },
      { id: "relations", number: "02", label: "Relations" },
      { id: "properties", number: "03", label: "Properties" },
    ],
    components: {
      overview: W12OverviewSection,
      relations: RelationViewsSection,
      properties: PropertiesSection,
    },
  },
  13: {
    defaultSection: "overview",
    nav: [
      { id: "overview", number: "01", label: "Overview" },
      { id: "vocabulary", number: "02", label: "Vocabulary" },
      { id: "storage", number: "03", label: "Storing & Comparing" },
      { id: "connectivity", number: "04", label: "Connectivity" },
      { id: "eulerhamilton", number: "05", label: "Euler & Hamilton" },
      { id: "shortestpath", number: "06", label: "Shortest Paths" },
      { id: "planar", number: "07", label: "Planar Graphs" },
    ],
    components: {
      overview: W13OverviewSection,
      vocabulary: VocabularySection,
      storage: StorageSection,
      connectivity: ConnectivitySection,
      eulerhamilton: EulerHamiltonSection,
      shortestpath: ShortestPathSection,
      planar: PlanarSection,
    },
  },
  14: {
    defaultSection: "overview",
    nav: [
      { id: "overview", number: "01", label: "Overview" },
      { id: "applications", number: "02", label: "Search & Codes" },
      { id: "traversal", number: "03", label: "Traversal" },
      { id: "spanning", number: "04", label: "Spanning Trees" },
      { id: "mst", number: "05", label: "Minimum Spanning Trees" },
      { id: "quiz", number: "06", label: "Quiz" },
      { id: "exercises", number: "07", label: "Exercises" },
    ],
    components: {
      overview: W14OverviewSection,
      applications: TreeApplicationsSection,
      traversal: TraversalSection,
      spanning: SpanningSection,
      mst: MstSection,
      quiz: QuizSection,
      exercises: Week14Exercises,
    },
  },
  15: {
    defaultSection: "fun",
    nav: [{ id: "fun", number: "01", label: "Final Exam" }],
    components: { fun: FinalExamSection },
  },
};

export default function App() {
  const [week, setWeek] = useState(1);
  const [stickyTopHeight, setStickyTopHeight] = useState(0);
  const stickyTopRef = useRef(null);
  const [sectionByWeek, setSectionByWeek] = useState({
    1: SECTIONS_BY_WEEK[1].defaultSection,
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
    12: SECTIONS_BY_WEEK[12].defaultSection,
    13: SECTIONS_BY_WEEK[13].defaultSection,
    14: SECTIONS_BY_WEEK[14].defaultSection,
    15: SECTIONS_BY_WEEK[15].defaultSection,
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
            {ActiveComponent ? <ActiveComponent /> : null}
          </main>
        </div>
      </div>
      <footer className="border-t border-[#211934] px-3 sm:px-5 lg:px-6 py-5 sm:py-6 text-center text-sm text-[#5B5470]">
        Created by Djuwita - 2026
      </footer>
    </div>
  );
}
