import { useState } from "react";
import { Panel, SectionTitle } from "../shared/ui";
import { PageHeader } from "../shared/Proof";

function PigeonAnimation() {
  const [placed, setPlaced] = useState(0);
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < placed; i++) counts[i % 4]++;
  const full = placed >= 5;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setPlaced(Math.min(5, placed + 1))} disabled={full} className="px-4 py-2 rounded-lg bg-[#7C3AED] text-white text-sm disabled:opacity-40">Place pigeon {Math.min(5, placed + 1)}</button>
        <button onClick={() => setPlaced(0)} className="px-4 py-2 rounded-lg border border-[#2A2140] text-[#9C93B3] text-sm hover:text-white">Reset</button>
        <span className="font-mono text-xs text-[#9C93B3] self-center">{placed} of 5 placed</span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {counts.map((count, i) => (
          <div key={i} className={`rounded-lg border p-3 min-h-[90px] flex flex-col items-center justify-end transition ${full && count >= 2 ? "border-[#F4B942] bg-[#3B2A10]/40" : "border-[#211934] bg-[#0F0A1A]"}`}>
            <div className="flex flex-wrap justify-center gap-1">
              {Array.from({ length: count }).map((_, k) => <span key={k} className="w-4 h-4 rounded-full bg-[#B48CFF]" />)}
            </div>
            <p className="mt-1 text-xs text-[#9C93B3]">hole {i + 1}</p>
          </div>
        ))}
      </div>
      {full && <p className="mt-2 text-sm text-[#4ADE80]">Pigeon 5 must share a hole: a collision is forced by counting alone.</p>}
    </div>
  );
}

function Pigeonholes() {
  const holes = [2, 1, 1, 1];
  return (
    <div>
      <div className="grid grid-cols-4 gap-3">
        {holes.map((count, i) => (
          <div key={i} className="rounded-lg border border-[#211934] bg-[#0F0A1A] p-3 min-h-[88px] flex flex-col items-center justify-end">
            <div className="flex flex-wrap justify-center gap-1">
              {Array.from({ length: count }).map((_, k) => <span key={k} className="w-4 h-4 rounded-full bg-[#B48CFF]" />)}
            </div>
            <p className="mt-1 text-xs text-[#9C93B3]">hole {i + 1}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#9C93B3]">5 pigeons, 4 holes. Hole 1 gets two pigeons: a collision is forced by counting alone.</p>
    </div>
  );
}

export default function PigeonholeSection() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="WEEK 10 - NUMBER THEORY AND COUNTING" title="The pigeonhole principle">
        Too many items, too few boxes.
      </PageHeader>

      <Panel>
        <SectionTitle title="The principle">
          If n + 1 (or more) objects are put into n boxes, at least one box holds 2 or more objects.
        </SectionTitle>
        <div className="mt-4"><PigeonAnimation /></div>
        <p className="mt-3 text-sm text-[#C9BFE3]">
          Why must it be true? Suppose every hole had at most 1 pigeon. Then there would be at most 4 pigeons. But there are 5. Contradiction.
        </p>
        <p className="mt-2 text-sm text-[#C9BFE3]">It proves something MUST happen. It does not count ways or say which box. Pigeonhole is a statement about functions: a map from a bigger set to a smaller set cannot be one-to-one.</p>
      </Panel>

      <Panel>
        <SectionTitle title="Examples" />
        <div className="mt-3 space-y-3 text-sm text-[#C9BFE3]">
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Birthdays</p><p className="mt-1">367 people, 366 possible birthdays (with Feb 29). 367 &gt; 366, so at least two share a birthday.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">First letters</p><p className="mt-1">27 English words, 26 possible first letters. 27 &gt; 26, so two start with the same letter.</p></div>
          <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3"><p className="font-semibold text-[#B48CFF]">Exam scores</p><p className="mt-1">102 students, 101 possible scores (0 to 100). 102 &gt; 101, so two get the same score.</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="Generalized pigeonhole: divide, then round up">
          If N objects go into k boxes, some box holds at least ⌈N / k⌉ objects.
        </SectionTitle>
        <div className="mt-3 rounded-lg bg-[#0F0A1A] border border-[#211934] p-3 font-mono text-base text-[#F4B942]">
          <p>100 students, 12 months: ⌈100 / 12⌉ = ⌈8.33⌉ = 9</p>
          <p>Some month has at least 9 students.</p>
        </div>
        <p className="mt-2 text-sm text-[#C9BFE3]">Why round up? If every month had 8 or fewer, there would be at most 96 students. We have 100.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">The ceiling ⌈x⌉ means "round up to the next whole number".</p>
      </Panel>

      <Panel>
        <SectionTitle title="Worked: 20 students, 5 classrooms">
          What can we guarantee?
        </SectionTitle>
        <p className="mt-3 text-sm text-[#C9BFE3]">⌈20 / 5⌉ = 4, so at least one room has 4 or more students. We cannot guarantee every room has 4, and not exactly 4: if every room had at most 3, the total would be at most 15, but we have 20.</p>
        <p className="mt-2 text-sm text-[#C9BFE3]">Socks: 4 colors. Pick 4 socks, you might have 4 different colors. The 5th sock must match one of the 4 colors. So 5 socks guarantee a matching pair.</p>
      </Panel>
    </div>
  );
}
