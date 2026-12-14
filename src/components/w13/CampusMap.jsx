import { CAMPUS } from "./campusData";

export function CampusMap({ highlight = [], showWeights = true, route = null }) {
  const { pos, edges } = CAMPUS;
  const lit = (u, v) => highlight.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
  // An ordered list of vertices becomes an SVG motion path, so a marker can
  // travel along the route the algorithm just found.
  const routePath = route && route.length > 1
    ? route.map((v, i) => `${i === 0 ? "M" : "L"} ${pos[v][0]} ${pos[v][1]}`).join(" ")
    : null;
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
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={hl ? "#F4B942" : "#4B3A7A"} strokeWidth={hl ? 3 : 2} style={{ transition: "stroke 300ms ease, stroke-width 300ms ease" }} />
            {showWeights && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} textAnchor="middle" fill={hl ? "#F4B942" : "#9C93B3"} fontSize="12" fontFamily="Consolas, monospace">{w}</text>}
          </g>
        );
      })}
      {routePath && (
        <circle r="5" fill="#4ADE80">
          <animateMotion dur={`${Math.max(2, route.length - 1)}s`} repeatCount="indefinite" path={routePath} />
        </circle>
      )}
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
