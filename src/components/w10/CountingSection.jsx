import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

export default function CountingSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="Sum and product rules">
        How many outcomes are there? Count without listing everything.
      </PageHeader>

      <Panel>
        <SectionTitle title="Counting principles">
          Methods for determining how many possible outcomes there are, without listing each possibility individually.
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">If you have 10 shirts, 5 pairs of pants, and 4 pairs of shoes, it is much easier to use a counting formula than to list every outfit.</p>
      </Panel>

      <Panel>
        <SectionTitle title="The sum rule: one task, separate cases, add">
          If one task can be done in m ways OR another in n ways, and both cannot happen at once, there are m + n ways.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>Lunch: 3 rice dishes OR 2 noodle dishes</p>
          <p className="text-[#4ADE80]">3 + 2 = 5 choices</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Keyword: "or", "either", "one of". The groups must be separate (disjoint). If they overlap, use inclusion-exclusion.</p>
      </Panel>

      <Panel>
        <SectionTitle title="The product rule: stages in a row, multiply">
          If a task has two stages, done in m ways AND then n ways, there are m × n ways in total.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>3 shirts × 4 pants</p>
          <p className="text-[#4ADE80]">3 × 4 = 12 outfits</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Keyword: "and", "then", "each". Two dice: 6 × 6 = 36 outcomes. Coffee: 3 sizes × 2 milks × 2 temperatures = 12 orders.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Sum or product? Read the keyword" />
        <DataTable
          rows={[
            ["", "ADD (OR)", "MULTIPLY (AND)"],
            ["Meaning", "Pick ONE thing from separate lists", "Make a sequence of choices"],
            ["Example", "4 pasta OR 3 rice → 4 + 3 = 7", "3 sizes THEN 2 milks THEN 2 temps → 3 × 2 × 2 = 12"],
          ]}
        />
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Mixing both: a code is 2 letters then 2 digits (26·26·10·10 = 67,600) OR a 3-digit number (1,000). Total 67,600 + 1,000 = 68,600 codes.
        </p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Focus on two questions: am I choosing ONE option from alternatives (add), or making multiple choices in sequence (multiply)?</p>
      </Panel>

      <Panel>
        <SectionTitle title="Quiz" />
        <div className="mt-4 space-y-4">
          <div><p className="text-sm text-white">1. A restaurant offers 5 pizzas and 3 burgers. You choose ONE meal. How many choices?</p><p className="mt-1 text-sm text-[#C9BFE3]">5 + 3 = 8.</p></div>
          <div><p className="text-sm text-white">2. You have 4 shirts AND 3 pants. How many outfits?</p><p className="mt-1 text-sm text-[#C9BFE3]">4 × 3 = 12.</p></div>
          <div><p className="text-sm text-white">3. A password is 2 letters followed by 1 digit (26 letters, 10 digits). How many passwords?</p><p className="mt-1 text-sm text-[#C9BFE3]">26 × 26 × 10 = 6,760.</p></div>
          <div><p className="text-sm text-white">4. One elective: 3 programming courses OR 2 design courses (no overlap). How many choices?</p><p className="mt-1 text-sm text-[#C9BFE3]">3 + 2 = 5.</p></div>
        </div>
      </Panel>
    </div>
  );
}
