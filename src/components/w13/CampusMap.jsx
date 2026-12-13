export const CAMPUS = {
  names: { A: "Gate", B: "Library", C: "Lab", D: "Canteen", E: "Hall", F: "Dorm" },
  pos: { A: [70, 90], B: [140, 40], C: [95, 165], D: [205, 90], E: [165, 195], F: [245, 150] },
  edges: [["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5], ["C", "D", 8], ["C", "E", 10], ["D", "E", 2], ["D", "F", 6], ["E", "F", 3]],
};

export function CampusMap({ highlight = [], showWeights = true }) {
  const { pos, edges, names } = CAMPUS;
  const lit = (u, v) => highlight.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
  return (
    <svg viewBox="0 0 300 230" className="w-full max-w-sm h-auto">
      {edges.map((e) => {
        const u = e[0];
        const v = e[1];
        const w = e[2];
        const x1 = pos[u][0];
        const y1 = pos[u][1];
        const x2 = pos[v][0];
        const y2 = pos[v][1];
        const hl = lit(u, v);
        return (
          <g key={u + v}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={hl ? "#F4B942" : "#4B3A7A"} strokeWidth={hl ? 3 : 2} />
            {showWeights && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} textAnchor="middle" fill={hl ? "#F4B942" : "#9C93B3"} fontSize="12" fontFamily="Consolas, monospace">{w}</text>}
          </g>
        );
      })}
      {Object.entries(pos).map((entry) => {
        const v = entry[0];
        const x = entry[1][0];
        const y = entry[1][1];
        return (
          <g key={v}>
            <circle cx={x} cy={y} r="17" fill="#1A1330" stroke="#B48CFF" strokeWidth="2" />
            <text x={x} y={y + 5} textAnchor="middle" fill="#E4D9FF" fontSize="14" fontFamily="Consolas, monospace">{v}</text>
          </g>
        );
      })}
    </svg>
  );
}
