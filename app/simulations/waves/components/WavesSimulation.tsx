"use client";

import React, { useState, useEffect, useRef } from "react";
import WavesFormulaCard from "./FormulaCard";

export default function WavesSimulation() {
  const [frequency, setFrequency] = useState(1.5); // Hz
  const [amplitude, setAmplitude] = useState(35); // px
  const [waveSpeed, setWaveSpeed] = useState(180); // px/s
  const [mode, setMode] = useState<"travelling" | "standing">("travelling");
  const [isPlaying, setIsPlaying] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  // Derived wave parameters
  const wavelengthPx = waveSpeed / frequency; // λ = v / f
  const k = (2 * Math.PI) / wavelengthPx; // wave number
  const omega = 2 * Math.PI * frequency; // angular frequency

  useEffect(() => {
    let lastTime = performance.now();
    let time = 0;

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        time += dt;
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
          const leftX = 50;
          const rightX = w - 50;

          // Equilibrium Reference Line (dashed)
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "#9ca3af";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(leftX, midY);
          ctx.lineTo(rightX, midY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Boundary Clamps
          ctx.fillStyle = "#18181b";
          ctx.fillRect(leftX - 12, midY - 45, 12, 90);
          ctx.fillRect(rightX, midY - 45, 12, 90);

          // Calculate String Waveform y(x, t)
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3.5;
          ctx.beginPath();

          const totalPoints = 300;
          const dx = (rightX - leftX) / totalPoints;

          for (let i = 0; i <= totalPoints; i++) {
            const x = leftX + i * dx;
            const distFromLeft = i * dx;

            let yVal = 0;
            if (mode === "travelling") {
              // y(x,t) = A * sin(k*x - ω*t)
              yVal = amplitude * Math.sin(k * distFromLeft - omega * time);
            } else {
              // Standing wave with fixed end nodes: 2A * sin(k*x) * cos(ω*t)
              yVal = amplitude * 1.5 * Math.sin(k * distFromLeft) * Math.cos(omega * time);
            }

            const py = midY - yVal;

            if (i === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();

          // Draw Discrete Particles / Beads on string (showing purely vertical oscillation)
          const numBeads = 18;
          const beadSpacing = (rightX - leftX) / (numBeads + 1);

          for (let b = 1; b <= numBeads; b++) {
            const bx = leftX + b * beadSpacing;
            const distFromLeft = b * beadSpacing;

            let yVal = 0;
            if (mode === "travelling") {
              yVal = amplitude * Math.sin(k * distFromLeft - omega * time);
            } else {
              yVal = amplitude * 1.5 * Math.sin(k * distFromLeft) * Math.cos(omega * time);
            }

            const by = midY - yVal;

            // Highlight one center bead in red to emphasize purely vertical motion
            const isCenterBead = b === 9;
            ctx.fillStyle = isCenterBead ? "#ef4444" : "#2563eb";
            ctx.strokeStyle = "#000000";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bx, by, isCenterBead ? 6.5 : 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Vertical velocity arrow on highlighted bead
            if (isCenterBead) {
              const vyScale = 0.15;
              const vY = -amplitude * omega * Math.cos(k * distFromLeft - omega * time);
              ctx.strokeStyle = "#ef4444";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(bx, by);
              ctx.lineTo(bx, by + vY * vyScale);
              ctx.stroke();
              ctx.fillStyle = "#ef4444";
              ctx.font = "bold 10px monospace";
              ctx.fillText("v_particle", bx + 10, by);
            }
          }

          // Wavelength Measure Bracket (λ)
          const lambdaStartX = leftX + 40;
          const lambdaEndX = lambdaStartX + wavelengthPx;
          if (lambdaEndX < rightX) {
            const bracketY = midY + amplitude + 35;
            ctx.strokeStyle = "#2563eb";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(lambdaStartX, bracketY - 8);
            ctx.lineTo(lambdaStartX, bracketY);
            ctx.lineTo(lambdaEndX, bracketY);
            ctx.lineTo(lambdaEndX, bracketY - 8);
            ctx.stroke();

            ctx.fillStyle = "#2563eb";
            ctx.font = "bold 11px monospace";
            ctx.textAlign = "center";
            ctx.fillText(`Wavelength λ = ${wavelengthPx.toFixed(0)}px`, (lambdaStartX + lambdaEndX) / 2, bracketY + 16);
          }

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, frequency, amplitude, waveSpeed, mode, k, omega, wavelengthPx]);

  return (
    <div className="w-full flex-1 flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Wave Canvas */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative w-full h-[400px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
            <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Frequency (f): <span className="text-blue-600">{frequency} Hz</span>
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Wave Speed (v): <span className="text-emerald-600">{waveSpeed} px/s</span>
              </span>
            </div>

            <div className="absolute top-3 right-4 z-10 flex items-center gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={() => setMode("travelling")}
                className={`px-2.5 py-1 rounded border text-xs font-bold transition-colors ${mode === "travelling" ? "bg-black text-white border-black" : "bg-white text-zinc-700 border-zinc-300 hover:border-black"}`}
              >
                Travelling Wave
              </button>
              <button
                type="button"
                onClick={() => setMode("standing")}
                className={`px-2.5 py-1 rounded border text-xs font-bold transition-colors ${mode === "standing" ? "bg-black text-white border-black" : "bg-white text-zinc-700 border-zinc-300 hover:border-black"}`}
              >
                Standing Wave
              </button>
            </div>

            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 font-mono">
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Wavelength (λ = v / f)</span>
              <span className="text-base font-bold text-blue-600">{wavelengthPx.toFixed(0)} px</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Angular Frequency (ω)</span>
              <span className="text-base font-bold text-black">{omega.toFixed(1)} rad/s</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Time Period (T = 1 / f)</span>
              <span className="text-base font-bold text-emerald-600">{(1 / frequency).toFixed(2)} s</span>
            </div>
          </div>
        </div>

        {/* Right: Controls & Formulas */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] font-mono text-xs flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <h2 className="text-base font-extrabold uppercase text-black">Controllers</h2>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1 bg-black text-white font-bold rounded border border-black hover:bg-zinc-800 transition-colors"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Frequency (f):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{frequency} Hz</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Wave Speed (v):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{waveSpeed} px/s</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="320"
                  step="10"
                  value={waveSpeed}
                  onChange={(e) => setWaveSpeed(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Amplitude (A):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{amplitude} px</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="60"
                  value={amplitude}
                  onChange={(e) => setAmplitude(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Formulas */}
          <WavesFormulaCard />
        </div>
      </div>
    </div>
  );
}

