"use client";

import React, { useState } from "react";

interface BuildingControlsCardProps {
  velocity: number;
  setVelocity: (v: number) => void;
  angleDeg: number;
  setAngleDeg: (a: number) => void;
  gravity: number;
  setGravity: (g: number) => void;
  heightH: number;
  setHeightH: (h: number) => void;
  isPlaying: boolean;
  canPausePlay: boolean;
  onLaunch: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

/**
 * Route-Specific Component: Controls for Building/Cliff Projectile with Up/Down Accordion Toggle
 */
export default function BuildingControlsCard({
  velocity,
  setVelocity,
  angleDeg,
  setAngleDeg,
  gravity,
  setGravity,
  heightH,
  setHeightH,
  isPlaying,
  canPausePlay,
  onLaunch,
  onTogglePlay,
  onReset,
}: BuildingControlsCardProps) {
  // Default controls dropdown is open
  const [isOpen, setIsOpen] = useState<boolean>(true);

  return (
    <div
      className={`bg-white border-2 border-black rounded-lg shadow-[4px_4px_0px_#000] w-72 transition-all duration-200 ${
        isOpen ? "p-4 space-y-3.5" : "p-2.5"
      }`}
    >
      {/* Header with Open/Close Toggle Button */}
      <div
        className={`flex items-center justify-between ${
          isOpen ? "border-b-2 border-black pb-2" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity text-left"
          title={isOpen ? "Collapse Controls (Up)" : "Expand Controls (Down)"}
          aria-expanded={isOpen}
        >
          <div className="w-5 h-5 rounded border-2 border-black bg-white flex items-center justify-center shadow-[1px_1px_0px_#000]">
            <svg
              className={`w-3 h-3 text-black transition-transform duration-200 ${
                isOpen ? "rotate-180" : "rotate-0"
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <span className="text-xs font-mono text-black font-extrabold uppercase tracking-wider">
            Building Controls
          </span>
        </button>

        <div className="flex items-center gap-2">
          {!isOpen && (
            <button
              onClick={onLaunch}
              className="px-2.5 py-0.5 bg-black hover:bg-zinc-800 text-white font-mono text-[10px] font-bold rounded border border-black shadow-[1px_1px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
            >
              {isPlaying ? "Restart" : "Fire"}
            </button>
          )}
        </div>

      </div>

      {/* Collapsible Sliders and Actions */}
      {isOpen && (
        <div className="space-y-3.5 pt-0.5">
          {/* 1. Building Height (h) */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1 font-bold">
              <span>Building Height (h):</span>
              <span className="text-black font-extrabold">{heightH} m</span>
            </div>
            <input
              type="range"
              min="10"
              max="80"
              step="2"
              value={heightH}
              disabled={isPlaying}
              onChange={(e) => setHeightH(parseFloat(e.target.value))}
              className="w-full accent-black cursor-pointer h-2 bg-zinc-200 rounded border border-black"
            />
          </div>

          {/* 2. Velocity (u) */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1 font-bold">
              <span>Velocity (u):</span>
              <span className="text-black">{velocity} m/s</span>
            </div>
            <input
              type="range"
              min="5"
              max="70"
              step="1"
              value={velocity}
              disabled={isPlaying}
              onChange={(e) => setVelocity(parseFloat(e.target.value))}
              className="w-full accent-black cursor-pointer h-2 bg-zinc-200 rounded border border-black"
            />
          </div>

          {/* 3. Launch Angle (theta) */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1 font-bold">
              <span>Angle (θ):</span>
              <span className="text-black">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="-20"
              max="75"
              step="1"
              value={angleDeg}
              disabled={isPlaying}
              onChange={(e) => setAngleDeg(parseFloat(e.target.value))}
              className="w-full accent-black cursor-pointer h-2 bg-zinc-200 rounded border border-black"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-0.5">
              <span>-20°</span>
              <span>0° (Horizontal)</span>
              <span>75°</span>
            </div>
          </div>

          {/* 4. Gravity (g) */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1 font-bold">
              <span>Gravity (g):</span>
              <span className="text-black">{gravity} m/s²</span>
            </div>
            <input
              type="range"
              min="1.6"
              max="20"
              step="0.2"
              value={gravity}
              disabled={isPlaying}
              onChange={(e) => setGravity(parseFloat(e.target.value))}
              className="w-full accent-black cursor-pointer h-2 bg-zinc-200 rounded border border-black"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2 border-t-2 border-black">
            <button
              onClick={onLaunch}
              className="flex-1 py-2 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded border-2 border-black transition-all shadow-[2px_2px_0px_rgba(0,0,0,0.3)] active:translate-x-0.5 active:translate-y-0.5"
            >
              {isPlaying ? "Restart" : "Fire"}
            </button>
            <button
              onClick={onTogglePlay}
              disabled={!canPausePlay}
              className="px-3.5 py-2 bg-white hover:bg-zinc-100 text-black font-mono text-xs font-bold rounded border-2 border-black disabled:opacity-40 transition-all shadow-[2px_2px_0px_#000]"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              onClick={onReset}
              className="px-3 py-2 bg-zinc-100 hover:bg-zinc-200 text-black font-mono text-xs font-bold rounded border-2 border-black transition-all shadow-[2px_2px_0px_#000]"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
