import React from "react";

/**
 * Presentational Component: Displays vector direction indicators (ux, uy, v)
 */
export default function VelocityLegend() {
  return (
    <div className="bg-white border-2 border-black rounded-lg px-4 py-2.5 text-xs font-mono text-black space-y-1.5 shadow-[3px_3px_0px_#000]">
      <div className="flex items-center gap-2">
        <span className="w-4 h-0.5 bg-black" />
        <span className="font-semibold">ux: Horizontal velocity (constant)</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-4 h-0.5 bg-black" />
        <span className="font-semibold">uy: Vertical velocity (changes with g)</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-4 h-0.5 bg-blue-600" />
        <span className="font-semibold text-blue-600">v: Resultant velocity vector</span>
      </div>
    </div>
  );
}

