import React from "react";

export default function ThermalFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Thermal Equations</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Linear Expansion: <span className="font-bold">ΔL = L₀ · α · ΔT</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Heat Supplied: <span className="font-bold">Q = m · c · ΔT = P · t</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Rate of Heating: <span className="font-bold">dT/dt = P / (m · c)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Area & Vol. Coefficients: <span className="font-bold">β ≈ 2α,  γ ≈ 3α</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Calorimetry & Expansion:</span> Materials with lower specific heat capacity \(c\) experience a faster temperature rise for a given power input \(P\), while materials with a higher coefficient \(\alpha\) (such as Aluminum) undergo larger fractional elongation \(\Delta L / L_0\).
      </div>
    </div>
  );
}

