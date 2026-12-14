// Shared campus-map graph used by the week 13 and week 14 examples.
// A–F are vertices; each edge carries a walking time in minutes.
export const CAMPUS = {
  names: { A: "Gate", B: "Library", C: "Lab", D: "Canteen", E: "Hall", F: "Dorm" },
  pos: { A: [70, 90], B: [140, 40], C: [95, 165], D: [205, 90], E: [165, 195], F: [245, 150] },
  edges: [["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5], ["C", "D", 8], ["C", "E", 10], ["D", "E", 2], ["D", "F", 6], ["E", "F", 3]],
};
