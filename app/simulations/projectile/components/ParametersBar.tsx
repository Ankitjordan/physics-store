"use client";

import React from "react";

interface ParametersBarProps {
  currentTime: number;
  totalFlightTime: number;
  maxHeight: number;
  totalRange: number;
  buildingHeight?: number;
}

/**
 * Common Client Component: Live parameters display (time, H_max, Range, Height)
 */
export default function ParametersBar({
  currentTime,
  totalFlightTime,
  maxHeight,
  totalRange,
  buildingHeight,
}: ParametersBarProps) {
  return (
    <div className="flex items-center gap-3 text-xs md:text-sm font-mono text-black">
      {buildingHeight !== undefined && (
        <div className="bg-white px-3 py-1.5 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
          <span className="text-zinc-500">h_building: </span>
          <span className="font-bold">{buildingHeight.toFixed(1)}m</span>
        </div>
      )}
      <div className="bg-white px-3 py-1.5 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
        <span className="text-zinc-500">t: </span>
        <span className="font-bold">{currentTime.toFixed(2)}s</span>
        <span className="text-zinc-400"> / {totalFlightTime.toFixed(2)}s</span>
      </div>
      <div className="bg-white px-3 py-1.5 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
        <span className="text-zinc-500">H_max: </span>
        <span className="font-bold">{maxHeight.toFixed(1)}m</span>
      </div>
      <div className="bg-white px-3 py-1.5 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
        <span className="text-zinc-500">Range: </span>
        <span className="font-bold">{totalRange.toFixed(1)}m</span>
      </div>
    </div>
  );
}
