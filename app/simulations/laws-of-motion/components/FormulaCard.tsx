import React from "react";

export default function LawsOfMotionFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Governing Equations</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Normal Force: <span className="font-bold">N = mg · cos(θ)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Max Static Friction: <span className="font-bold">f_s(max) = μ_s · N</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Kinetic Friction: <span className="font-bold">f_k = μ_k · N</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Net Acceleration: <span className="font-bold">a = (F_app − mg·sinθ − f) / m</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Impending Motion Condition:</span> Motion begins only when applied net driving force exceeds maximum static friction $f_s(\max)$. Once moving, kinetic friction $f_k$ opposes motion.
      </div>
    </div>
  );
}

