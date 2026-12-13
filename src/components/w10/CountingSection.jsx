import { useState } from "react";
import { Panel, SectionTitle, DataTable } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function ProductRuleLab() {
  const [level, setLevel] = useState(0);
  const sizes = ["S", "M", "L"];
  const milks = ["oat", "dairy"];
  const temps = ["hot", "iced"];
  const [ans, setAns] = useState("");
  const [checked, setChecked] = useState(false);
  const correct = 3 * 2 * 2;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setLevel(Math.min(3, level + 1))} disabled={level >= 3} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">Grow tree · stage {Math.min(3, level + 1)}</button>
        <button onClick={() => setLevel(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
      </div>
      <div className="mt-3 space-y-3 font-mono text-sm">
        {level >= 1 && (
          <div>
            <p className="text-[#9C93B3]">Stage 1 · size: {sizes.join(", ")} ({sizes.length} choices)</p>
            <div className="mt-1 flex flex-wrap gap-1">{sizes.map((s) => <span key={s} className="px-3 py-1 rounded bg-[#7C3AED] text-white">{s}</span>)}</div>
          </div>
        )}
        {level >= 2 && (
          <div>
            <p className="text-[#9C93B3]">Stage 2 · milk: {milks.join(", ")} ({milks.length} choices). Running total {sizes.length} × {milks.length} = {sizes.length * milks.length}.</p>
            <div className="mt-1 flex flex-wrap gap-1">{sizes.flatMap((s) => milks.map((m) => <span key={s + m} className="px-2 py-0.5 rounded bg-[#4ADE80] text-[#0A0714] text-xs">{s}{m}</span>))}</div>
          </div>
        )}
        {level >= 3 && (
          <div>
            <p className="text-[#9C93B3]">Stage 3 · temperature: {temps.join(", ")} ({temps.length} choices). Total {sizes.length} × {milks.length} × {temps.length} = {correct}.</p>
            <p className="mt-1 text-[#4ADE80] font-bold">12 possible coffee orders</p>
          </div>
        )}
      </div>
      <div className="mt-4 border-t border-[#211934] pt-3">
        <p className="text-sm text-white">Try it: a meal = 3 mains × 2 drinks × 2 desserts. How many meals?</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input value={ans} onChange={(e) => { setAns(e.target.value); setChecked(false); }} placeholder="?" className="w-24 rounded-lg bg-[#0A0714] border border-[#2A2140] px-3 py-2 text-center font-mono text-[#E4D9FF]" />
          <button onClick={() => setChecked(true)} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm">Check</button>
        </div>
        {checked && <p className={`mt-2 text-sm ${Number(ans) === correct ? "text-[#4ADE80]" : "text-[#F87171]"}`}>{Number(ans) === correct ? "Correct: 3 × 2 × 2 = 12." : "Not quite. Multiply the three stage counts: 3 × 2 × 2."}</p>}
      </div>
    </div>
  );
}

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
        <SectionTitle title="Interactive product rule">Grow the tree stage by stage, then try a problem yourself.</SectionTitle>
        <div className="mt-3"><ProductRuleLab /></div>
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
