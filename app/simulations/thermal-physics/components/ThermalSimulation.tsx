"use client";

import React, { useState, useEffect, useRef } from "react";
import ThermalFormulaCard from "./FormulaCard";

type Material = {
  name: string;
  alpha: number; // 10^-6 / °C
  specificHeat: number; // J / (kg·°C)
  color: string;
};

const MATERIALS: Material[] = [
  { name: "Copper", alpha: 17, specificHeat: 385, color: "#b45309" },
  { name: "Aluminum", alpha: 23, specificHeat: 900, color: "#71717a" },
  { name: "Iron / Steel", alpha: 12, specificHeat: 450, color: "#3f3f46" },
  { name: "Brass", alpha: 19, specificHeat: 380, color: "#d97706" },
];

export default function ThermalSimulation() {
  const [materialIdx, setMaterialIdx] = useState(0);
  const [heatPowerW, setHeatPowerW] = useState(150); // Watts
  const [massKg, setMassKg] = useState(1.0); // kg
  const [isPlaying, setIsPlaying] = useState(true);

  // Dynamic state
  const [tempC, setTempC] = useState(25); // Celsius
  const [timeSec, setTimeSec] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  const mat = MATERIALS[materialIdx];
  const initialLengthMm = 500; // mm
  const deltaT = tempC - 25;
  const deltaLMm = initialLengthMm * (mat.alpha * 1e-6) * deltaT; // mm expansion
  const heatSuppliedJ = heatPowerW * timeSec;

  const handleReset = () => {
    setTempC(25);
    setTimeSec(0);
  };

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        setTimeSec((prevT) => {
          const nextT = prevT + dt;
          // Q = m * c * ΔT  =>  dT = (P * dt) / (m * c)
          const dTemp = (heatPowerW * dt) / (massKg * mat.specificHeat);
          setTempC((prevC) => prevC + dTemp);
          return nextT;
        });
      }

      // Render
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const w = canvas.clientWidth;
          const h = canvas.clientHeight;
          const dpr = window.devicePixelRatio || 1;
          if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
            canvas.width = w * dpr;
            canvas.height = h * dpr;
          }

          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, w, h);

          const midY = h * 0.52;
          const leftX = 80;
          const baseRodWidth = w - 240;
          const expansionScalePx = deltaLMm * 250; // visually magnified
          const currentRodWidth = baseRodWidth + expansionScalePx;
          const rodHeight = 36;

          // Left Fixed Wall
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(leftX, midY - 60);
          ctx.lineTo(leftX, midY + 60);
          ctx.stroke();

          // Left Hatching
          for (let y = midY - 50; y < midY + 60; y += 14) {
            ctx.beginPath();
            ctx.moveTo(leftX, y);
            ctx.lineTo(leftX - 12, y + 10);
            ctx.strokeStyle = "#71717a";
            ctx.stroke();
          }

          // Bunsen Burner Flame underneath rod
          const flameCenterX = leftX + baseRodWidth * 0.45;
          const flameY = midY + rodHeight / 2 + 55;

          if (heatPowerW > 0 && isPlaying) {
            // Burner stand
            ctx.strokeStyle = "#000000";
            ctx.lineWidth = 2.5;
            ctx.strokeRect(flameCenterX - 15, flameY, 30, 25);

            // Flickering Flame
            const flicker = Math.sin(now * 0.02) * 4;
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.moveTo(flameCenterX - 10, flameY);
            ctx.quadraticCurveTo(flameCenterX + flicker, flameY - 32, flameCenterX, flameY - 45);
            ctx.quadraticCurveTo(flameCenterX - flicker, flameY - 32, flameCenterX + 10, flameY);
            ctx.fill();

            ctx.fillStyle = "#fbbf24"; // Inner yellow core
            ctx.beginPath();
            ctx.moveTo(flameCenterX - 5, flameY);
            ctx.quadraticCurveTo(flameCenterX, flameY - 20, flameCenterX, flameY - 28);
            ctx.quadraticCurveTo(flameCenterX, flameY - 20, flameCenterX + 5, flameY);
            ctx.fill();
          }

          // Metal Rod
          ctx.fillStyle = mat.color;
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.fillRect(leftX, midY - rodHeight / 2, currentRodWidth, rodHeight);
          ctx.strokeRect(leftX, midY - rodHeight / 2, currentRodWidth, rodHeight);

          // Original length guide (dashed)
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "#71717a";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(leftX + baseRodWidth, midY - 60);
          ctx.lineTo(leftX + baseRodWidth, midY + 60);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = "bold 11px monospace";
          ctx.fillStyle = "#71717a";
          ctx.fillText(`L₀ = ${initialLengthMm}mm`, leftX + baseRodWidth / 2 - 40, midY - rodHeight / 2 - 10);

          // Dial / Micrometer Gauge on Right
          const gaugeX = leftX + currentRodWidth + 20;
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(gaugeX + 35, midY, 35, 0, Math.PI * 2);
          ctx.stroke();

          // Dial pointer needle
          const needleAngle = (deltaLMm * 8) - Math.PI / 2;
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(gaugeX + 35, midY);
          ctx.lineTo(gaugeX + 35 + Math.cos(needleAngle) * 26, midY + Math.sin(needleAngle) * 26);
          ctx.stroke();

          ctx.fillStyle = "#dc2626";
          ctx.font = "bold 11px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`+${deltaLMm.toFixed(3)} mm`, gaugeX + 35, midY + 52);

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, heatPowerW, massKg, mat, deltaLMm]);

  return (
    <div className="w-full flex-1 flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Thermal Dilatometer Visualizer */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative w-full h-[420px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
            <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Temperature: <span className="text-red-600">{tempC.toFixed(1)} °C</span>
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Material: <span className="text-amber-700">{mat.name}</span>
              </span>
            </div>
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 font-mono">
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Linear Expansion (ΔL)</span>
              <span className="text-base font-bold text-red-600">+{deltaLMm.toFixed(3)} mm</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Heat Energy Supplied</span>
              <span className="text-base font-bold text-emerald-600">{(heatSuppliedJ / 1000).toFixed(1)} kJ</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Temperature Rise (ΔT)</span>
              <span className="text-base font-bold text-black">+{deltaT.toFixed(1)} °C</span>
            </div>
          </div>
        </div>

        {/* Right: Controllers & Equations */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] font-mono text-xs flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <h2 className="text-base font-extrabold uppercase text-black">Controllers</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1 bg-black text-white font-bold rounded border border-black hover:bg-zinc-800 transition-colors"
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3 py-1 bg-white text-black font-bold rounded border border-black hover:bg-zinc-100 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-3.5">
              <div>
                <span className="font-bold block mb-1.5">Material Selection:</span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  {MATERIALS.map((m, idx) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setMaterialIdx(idx)}
                      className={`py-1.5 px-2 rounded border font-bold text-left transition-colors ${materialIdx === idx ? "bg-black text-white border-black" : "bg-zinc-50 border-zinc-300 hover:border-black"}`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Heater Power (P):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{heatPowerW} W</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="400"
                  step="25"
                  value={heatPowerW}
                  onChange={(e) => setHeatPowerW(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Rod Mass (m):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{massKg} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={massKg}
                  onChange={(e) => setMassKg(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Formulas */}
          <ThermalFormulaCard />
        </div>
      </div>
    </div>
  );
}

