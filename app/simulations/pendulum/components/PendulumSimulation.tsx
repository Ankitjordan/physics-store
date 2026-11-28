"use client";

import React, { useState, useEffect, useRef } from "react";
import PendulumFormulaCard from "./FormulaCard";

export default function PendulumSimulation() {
  const [lengthM, setLengthM] = useState(1.5); // meters
  const [gravity, setGravity] = useState(9.8); // m/s²
  const [initialAngleDeg, setInitialAngleDeg] = useState(30); // deg
  const [damping, setDamping] = useState(0.02);
  const [isPlaying, setIsPlaying] = useState(true);

  // Dynamic state
  const [theta, setTheta] = useState((30 * Math.PI) / 180);
  const [omega, setOmega] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  // Period calculations
  const tSmall = 2 * Math.PI * Math.sqrt(lengthM / gravity);
  const theta0Rad = (initialAngleDeg * Math.PI) / 180;
  const tNonlinear = tSmall * (1 + (theta0Rad * theta0Rad) / 16);

  // Physics state ref for jitter-free 60fps symplectic Euler
  const physRef = useRef({ theta: theta0Rad, omega: 0 });

  const handleReset = () => {
    const rad = (initialAngleDeg * Math.PI) / 180;
    physRef.current = { theta: rad, omega: 0 };
    setTheta(rad);
    setOmega(0);
  };

  useEffect(() => {
    const rad = (initialAngleDeg * Math.PI) / 180;
    physRef.current = { theta: rad, omega: 0 };
    setTheta(rad);
    setOmega(0);
  }, [initialAngleDeg]);

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        const curr = physRef.current;
        // Nonlinear pendulum equation: d²θ/dt² = -(g/L)*sin(θ) - b*ω
        const alpha = -(gravity / lengthM) * Math.sin(curr.theta) - damping * curr.omega;
        curr.omega += alpha * dt;
        curr.theta += curr.omega * dt;

        setTheta(curr.theta);
        setOmega(curr.omega);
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

          const pivotX = w * 0.5;
          const pivotY = 55;
          const scalePxPerM = 150;
          const stringLenPx = lengthM * scalePxPerM;

          const currTheta = physRef.current.theta;
          const currOmega = physRef.current.omega;

          const bobX = pivotX + stringLenPx * Math.sin(currTheta);
          const bobY = pivotY + stringLenPx * Math.cos(currTheta);

          // Ceiling support
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(pivotX - 60, pivotY);
          ctx.lineTo(pivotX + 60, pivotY);
          ctx.stroke();

          // Ceiling hatching
          for (let x = pivotX - 50; x < pivotX + 60; x += 14) {
            ctx.beginPath();
            ctx.moveTo(x, pivotY);
            ctx.lineTo(x + 10, pivotY - 10);
            ctx.strokeStyle = "#71717a";
            ctx.stroke();
          }

          // Pivot pin
          ctx.fillStyle = "#000000";
          ctx.beginPath();
          ctx.arc(pivotX, pivotY, 4, 0, Math.PI * 2);
          ctx.fill();

          // Equilibrium vertical reference line
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "#9ca3af";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(pivotX, pivotY);
          ctx.lineTo(pivotX, pivotY + stringLenPx + 30);
          ctx.stroke();
          ctx.setLineDash([]);

          // Trajectory sweep arc
          ctx.setLineDash([3, 4]);
          ctx.strokeStyle = "#e4e4e7";
          ctx.beginPath();
          ctx.arc(pivotX, pivotY, stringLenPx, Math.PI / 2 - 1.2, Math.PI / 2 + 1.2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Angle arc
          if (Math.abs(currTheta) > 0.05) {
            ctx.strokeStyle = "#2563eb"; // Blue
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            const startAngle = Math.PI / 2;
            const endAngle = Math.PI / 2 + currTheta;
            ctx.arc(pivotX, pivotY, 45, Math.min(startAngle, endAngle), Math.max(startAngle, endAngle));
            ctx.stroke();

            ctx.font = "bold 12px monospace";
            ctx.fillStyle = "#2563eb";
            ctx.fillText(`θ = ${((currTheta * 180) / Math.PI).toFixed(1)}°`, pivotX + (currTheta > 0 ? 52 : -95), pivotY + 45);
          }

          // Pendulum Rod / String
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(pivotX, pivotY);
          ctx.lineTo(bobX, bobY);
          ctx.stroke();

          // Pendulum Bob
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(bobX, bobY, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Tangential Velocity Vector
          if (Math.abs(currOmega) > 0.05) {
            const vTan = currOmega * lengthM;
            const tanAngle = currTheta + (vTan > 0 ? 0 : Math.PI);
            const vLen = Math.abs(vTan) * 25;

            const vx = vLen * Math.cos(tanAngle);
            const vy = -vLen * Math.sin(tanAngle);

            ctx.strokeStyle = "#059669"; // Emerald
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(bobX, bobY);
            ctx.lineTo(bobX + vx, bobY + vy);
            ctx.stroke();
            ctx.fillStyle = "#059669";
            ctx.beginPath();
            ctx.arc(bobX + vx, bobY + vy, 3.5, 0, Math.PI * 2);
            ctx.fill();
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
  }, [isPlaying, lengthM, gravity, damping, theta, omega]);

  const currentDeg = (theta * 180) / Math.PI;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Canvas Visualizer */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="relative w-full h-[460px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Angle: <span className="text-blue-600">{currentDeg.toFixed(1)}°</span>
            </span>
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Angular Speed: <span className="text-emerald-600">{omega.toFixed(2)} rad/s</span>
            </span>
          </div>

          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 font-mono">
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Period (Small-Angle Approx)</span>
            <span className="text-base font-bold text-black">{tSmall.toFixed(2)} s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Nonlinear Period (Est)</span>
            <span className="text-base font-bold text-blue-600">{tNonlinear.toFixed(2)} s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Gravity Environment</span>
            <span className="text-base font-bold text-emerald-600">{gravity.toFixed(1)} m/s²</span>
          </div>
        </div>
      </div>

      {/* Right: Controls & Presets */}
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
              <div className="flex justify-between font-bold mb-1">
                <span>String Length (L):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{lengthM} m</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={lengthM}
                onChange={(e) => setLengthM(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Initial Angle (θ₀):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{initialAngleDeg}°</span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                value={initialAngleDeg}
                onChange={(e) => {
                  const deg = Number(e.target.value);
                  setInitialAngleDeg(deg);
                  setTheta((deg * Math.PI) / 180);
                  setOmega(0);
                }}
                className="w-full accent-black cursor-pointer"
              />
              <div className="text-[10px] text-zinc-500 mt-0.5">Note: Small angle approximation valid for θ &lt; 15°</div>
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Air Damping:</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{damping}</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.1"
                step="0.01"
                value={damping}
                onChange={(e) => setDamping(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </div>

          {/* Gravity Environment Presets */}
          <div className="pt-3 border-t border-zinc-200">
            <span className="text-[11px] font-bold text-zinc-600 block mb-1.5">Celestial Presets:</span>
            <div className="grid grid-cols-3 gap-1.5 text-[10px]">
              <button
                type="button"
                onClick={() => setGravity(9.8)}
                className={`py-1 rounded border text-center font-bold ${gravity === 9.8 ? "bg-black text-white border-black" : "bg-zinc-50 border-zinc-300 hover:border-black"}`}
              >
                Earth (9.8)
              </button>
              <button
                type="button"
                onClick={() => setGravity(1.62)}
                className={`py-1 rounded border text-center font-bold ${gravity === 1.62 ? "bg-black text-white border-black" : "bg-zinc-50 border-zinc-300 hover:border-black"}`}
              >
                Moon (1.6)
              </button>
              <button
                type="button"
                onClick={() => setGravity(24.8)}
                className={`py-1 rounded border text-center font-bold ${gravity === 24.8 ? "bg-black text-white border-black" : "bg-zinc-50 border-zinc-300 hover:border-black"}`}
              >
                Jupiter (24.8)
              </button>
            </div>
          </div>
        </div>

        {/* Server Rendered Formula Card */}
        <PendulumFormulaCard />
      </div>
    </div>
  );
}
