import { createRoot } from "react-dom/client";
import "./index.css";
import FunctionsPracticeLab from "./components/w9/FunctionsPracticeLab";

const params = new URLSearchParams(window.location.search);
const lab = params.get("lab") || "q1";
const step = Number(params.get("step") || 0);

createRoot(document.getElementById("root")).render(
  <div className="min-h-screen bg-[#0B0714] p-4 sm:p-8">
    <div className="max-w-6xl mx-auto">
      <FunctionsPracticeLab initialLab={lab} initialStep={step} />
    </div>
  </div>,
);
