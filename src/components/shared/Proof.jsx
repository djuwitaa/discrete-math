import { Panel } from "./ui";

// Shared page header used by every proof-method tab.
export function PageHeader({ eyebrow, title, children }) {
  return (
    <div>
      <p className="text-xs tracking-wide text-[#B48CFF] font-mono mb-2">{eyebrow}</p>
      <h2 className="font-heading text-2xl md:text-3xl font-semibold text-white">{title}</h2>
      {children && <p className="mt-2 text-[#9C93B3] max-w-3xl">{children}</p>}
    </div>
  );
}

// The 6-row recipe card that every proof method ends with.
export function CheatKey({ title, tagline, rows }) {
  return (
    <Panel>
      <p className="text-sm font-semibold text-white">{title}</p>
      {tagline && <p className="mt-1 font-mono text-xs sm:text-sm text-[#F4B942] break-words">{tagline}</p>}
      <div className="mt-4 space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="grid sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-3">
            <p className="text-[11px] font-semibold tracking-wide text-[#B48CFF] pt-0.5">{r.label}</p>
            <p className="text-sm text-[#C9BFE3]">{r.value}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// A single worked example: claim, proof lines, strategy, QED.
export function ProofExample({ tag, claim, proof, strategy, extra }) {
  return (
    <div className="rounded-xl bg-[#0F0A1A] border border-[#211934] p-4">
      <p className="text-xs font-mono text-[#B48CFF]">{tag}</p>
      <div className="mt-2 rounded-lg bg-[#130E20] border border-[#2A2140] p-3">
        <p className="text-xs font-semibold tracking-wide text-[#9C93B3]">CLAIM</p>
        <p className="mt-1 font-mono text-sm text-[#F4B942] break-words">{claim}</p>
      </div>
      <div className="mt-3 rounded-lg bg-[#130E20] border border-[#2A2140] p-3">
        <p className="text-xs font-semibold tracking-wide text-[#9C93B3]">PROOF</p>
        <div className="mt-2 space-y-2">
          {proof.map((line, i) => (
            <div key={i}>
              {line.text && <p className="text-sm text-[#E4D9FF]">{line.text}</p>}
              {line.formula && <p className="mt-1 font-mono text-sm text-[#F4B942] whitespace-pre-wrap break-words">{line.formula}</p>}
            </div>
          ))}
        </div>
      </div>
      {strategy && (
        <div className="mt-3 rounded-lg bg-[#130E20] border border-[#2A2140] p-3">
          <p className="text-xs font-semibold tracking-wide text-[#9C93B3]">STRATEGY</p>
          <ul className="mt-1 space-y-1">
            {strategy.map((s, i) => <li key={i} className="text-sm text-[#C9BFE3]">• {s}</li>)}
          </ul>
        </div>
      )}
      {extra}
      <p className="mt-3 text-right font-mono text-sm text-[#4ADE80]">∎  Q.E.D.</p>
    </div>
  );
}

// A compact definition card used in the Definition Vault.
export function DefinitionCard({ name, formula }) {
  return (
    <div className="rounded-lg bg-[#0F0A1A] border border-[#211934] p-3">
      <p className="text-xs font-semibold tracking-wide text-[#B48CFF]">{name.toUpperCase()}</p>
      <p className="mt-1 font-mono text-sm text-[#F4B942] break-words">{formula}</p>
    </div>
  );
}
