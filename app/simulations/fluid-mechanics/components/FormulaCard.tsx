import React from "react";

export default function FluidFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Governing Fluid Laws</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Continuity Equation: <span className="font-bold">A₁ v₁ = A₂ v₂</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Bernoulli&apos;s Theorem: <span className="font-bold">P + ½ρv² + ρgh = constant</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Venturi Pressure Drop: <span className="font-bold">ΔP = ½ρ(v₂² − v₁²)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Manometer Height Difference: <span className="font-bold">Δh = ΔP / (ρ · g)</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Conservation of Mass & Energy:</span> As cross-sectional area decreases at the throat, flow speed increases (continuity). By Bernoulli&apos;s principle, higher kinetic energy requires lower static pressure, resulting in the observed liquid column height difference \(\Delta h\).
      </div>
    </div>
  );
}

