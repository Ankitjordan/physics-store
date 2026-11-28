import React from "react";

export default function CollisionsFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Conservation Laws</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Momentum Conservation: <span className="font-bold">m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Restitution: <span className="font-bold">e = −(v₂ − v₁) / (u₂ − u₁)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Post-Collision v₁: <span className="font-bold">[(m₁−em₂)u₁ + (1+e)m₂u₂] / (m₁+m₂)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Post-Collision v₂: <span className="font-bold">[(1+e)m₁u₁ + (m₂−em₁)u₂] / (m₁+m₂)</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Energy Check:</span> For $e = 1$ (perfectly elastic), kinetic energy is conserved ($\Delta K = 0$). For $e &lt; 1$, mechanical kinetic energy transforms into internal deformation heat.
      </div>
    </div>
  );
}

