"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import LawsOfMotionFormulaCard from "./FormulaCard";

export default function InclineSimulation() {
  // Parameters
  const [thetaDeg, setThetaDeg] = useState(30);
  const [mass, setMass] = useState(10); // kg
  const [appliedForce, setAppliedForce] = useState(0); // N (positive = pushing up incline)
  const [muS, setMuS] = useState(0.4); // static friction
  const [muK, setMuK] = useState(0.3); // kinetic friction
  const [isPlaying, setIsPlaying] = useState(true);

  // Dynamic state
  const [state, setState] = useState({
    pos: 240, // distance along incline from bottom (px)
    vel: 0,   // velocity along incline (m/s)
    acc: 0,   // acceleration (m/s²)
    frictionForce: 0,
    normalForce: 0,
    motionStatus: "At Rest (Static)",
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  const g = 9.8;
  const pixelsPerMeter = 45;

  const handleReset = () => {
    setState({
      pos: 240,
      vel: 0,
      acc: 0,
      frictionForce: 0,
      normalForce: 0,
      motionStatus: "At Rest (Static)",
    });
  };

  // Accurate Rigorous Physics Step
  const updatePhysics = useCallback(
    (dt: number) => {
      const thetaRad = (thetaDeg * Math.PI) / 180;
      const mg = mass * g;
      const mgParallel = mg * Math.sin(thetaRad); // pulls down incline
      const mgPerp = mg * Math.cos(thetaRad);     // presses into incline
      const N = mgPerp;

      const fStaticMax = muS * N;
      const fKinetic = muK * N;

      // Net driving force without friction (positive = up incline, negative = down incline)
      const drivingForce = appliedForce - mgParallel;

      let a = 0;
      let friction = 0;
      let status = "At Rest";

      if (Math.abs(state.vel) < 0.005) {
        // Stationary state: check if driving force exceeds maximum static friction
        if (Math.abs(drivingForce) <= fStaticMax) {
          // Static friction exactly balances driving force
          friction = -drivingForce;
          a = 0;
          status = "At Rest (Static Equilibrium)";
        } else {
          // Overcomes static friction, begins accelerating
          const dir = Math.sign(drivingForce);
          friction = -dir * fKinetic;
          a = (drivingForce + friction) / mass;
          status = dir > 0 ? "Accelerating Upwards" : "Accelerating Downwards";
        }
      } else {
        // Moving state: kinetic friction strictly opposes velocity
        const dir = Math.sign(state.vel);
        friction = -dir * fKinetic;
        a = (drivingForce + friction) / mass;
        status = state.vel > 0 ? "Sliding Upwards" : "Sliding Downwards";
      }

      // Semi-implicit integration
      let newVel = state.vel + a * dt;

      // If velocity reversed sign under friction alone, block comes to rest
      if (Math.sign(newVel) !== Math.sign(state.vel) && Math.abs(state.vel) > 0.005 && Math.abs(drivingForce) <= fStaticMax) {
        newVel = 0;
        a = 0;
        friction = -drivingForce;
        status = "At Rest (Static Equilibrium)";
      }

      let newPos = state.pos + newVel * pixelsPerMeter * dt;

      // Incline physical boundaries
      const minPos = 35;
      const maxPos = 510;
      if (newPos <= minPos) {
        newPos = minPos;
        newVel = 0;
        a = 0;
        status = "Reached Bottom";
      } else if (newPos >= maxPos) {
        newPos = maxPos;
        newVel = 0;
        a = 0;
        status = "Reached Top";
      }

      setState({
        pos: newPos,
        vel: newVel,
        acc: a,
        frictionForce: friction,
        normalForce: N,
        motionStatus: status,
      });
    },
    [thetaDeg, mass, appliedForce, muS, muK, state.vel, state.pos]
  );

  // Animation Loop
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.035);
      lastTime = currentTime;

      if (isPlaying) {
        updatePhysics(dt);
      }

      // Render on canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const width = canvas.clientWidth;
          const height = canvas.clientHeight;
          const dpr = window.devicePixelRatio || 1;

          if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
            canvas.width = width * dpr;
            canvas.height = height * dpr;
          }

          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, width, height);

          // Geometry
          const baseLeftX = 80;
          const baseY = height - 65;
          const inclineLen = 560;
          const thetaRad = (thetaDeg * Math.PI) / 180;
          const baseRightX = baseLeftX + inclineLen * Math.cos(thetaRad);
          const topInclineY = baseY - inclineLen * Math.sin(thetaRad);

          // Ground Line
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(20, baseY);
          ctx.lineTo(width - 20, baseY);
          ctx.stroke();

          // Floor Hatching
          for (let hx = 30; hx < width - 30; hx += 16) {
            ctx.beginPath();
            ctx.moveTo(hx, baseY);
            ctx.lineTo(hx - 10, baseY + 12);
            ctx.strokeStyle = "#d4d4d8";
            ctx.stroke();
          }

          // Wedge
          ctx.fillStyle = "#fafafa";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(baseLeftX, baseY);
          ctx.lineTo(baseRightX, baseY);
          ctx.lineTo(baseRightX, topInclineY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Angle Arc
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(baseLeftX, baseY, 42, -thetaRad, 0);
          ctx.stroke();
          ctx.font = "bold 12px monospace";
          ctx.fillStyle = "#000000";
          ctx.fillText(`θ = ${thetaDeg}°`, baseLeftX + 48, baseY - 12);

          // Block on Incline
          const s = state.pos;
          const blockBottomCenterX = baseLeftX + s * Math.cos(thetaRad);
          const blockBottomCenterY = baseY - s * Math.sin(thetaRad);

          const blockW = 60;
          const blockH = 40;

          ctx.save();
          ctx.translate(blockBottomCenterX, blockBottomCenterY);
          ctx.rotate(-thetaRad);

          // Block Body
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.fillRect(-blockW / 2, -blockH, blockW, blockH);
          ctx.strokeRect(-blockW / 2, -blockH, blockW, blockH);

          // Mass label
          ctx.fillStyle = "#000000";
          ctx.font = "bold 12px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`${mass} kg`, 0, -blockH / 2 + 4);

          const centerLocalY = -blockH / 2;

          // 1. Normal Force N (Perpendicular upwards)
          const nLen = Math.min(75, (state.normalForce / (mass * g)) * 50);
          ctx.strokeStyle = "#2563eb"; // Blue
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, centerLocalY);
          ctx.lineTo(0, centerLocalY - nLen);
          ctx.stroke();
          ctx.fillStyle = "#2563eb";
          ctx.beginPath();
          ctx.arc(0, centerLocalY - nLen, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillText("N", 12, centerLocalY - nLen + 6);

          // 2. Applied Force F
          if (Math.abs(appliedForce) > 0.1) {
            const fLen = (appliedForce / 150) * 60;
            ctx.strokeStyle = "#dc2626"; // Red
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(0, centerLocalY);
            ctx.lineTo(fLen, centerLocalY);
            ctx.stroke();
            ctx.fillStyle = "#dc2626";
            ctx.beginPath();
            ctx.arc(fLen, centerLocalY, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText("F", fLen, centerLocalY - 6);
          }

          // 3. Friction Force f
          if (Math.abs(state.frictionForce) > 0.1) {
            const frLen = (state.frictionForce / 150) * 60;
            ctx.strokeStyle = "#d97706"; // Amber
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(frLen, 0);
            ctx.stroke();
            ctx.fillStyle = "#d97706";
            ctx.beginPath();
            ctx.arc(frLen, 0, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText("f", frLen, 14);
          }

          ctx.restore();

          // 4. Gravity Vector mg in Global Coordinates
          const mgLen = 50;
          ctx.strokeStyle = "#059669"; // Emerald
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(blockBottomCenterX, blockBottomCenterY - blockH / 2);
          ctx.lineTo(blockBottomCenterX, blockBottomCenterY - blockH / 2 + mgLen);
          ctx.stroke();
          ctx.fillStyle = "#059669";
          ctx.beginPath();
          ctx.arc(blockBottomCenterX, blockBottomCenterY - blockH / 2 + mgLen, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = "bold 11px monospace";
          ctx.fillText("mg", blockBottomCenterX + 10, blockBottomCenterY - blockH / 2 + mgLen);

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, updatePhysics, thetaDeg, mass, appliedForce]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Side: Canvas & Metrics */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="relative w-full h-[460px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-3 font-mono text-xs">
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Status: <span className="text-blue-600">{state.motionStatus}</span>
            </span>
          </div>

          <div className="absolute top-3 right-4 z-10 flex items-center gap-3 font-mono text-[11px] bg-white/95 px-3 py-1 rounded border border-black shadow-[2px_2px_0px_#000]">
            <span className="flex items-center gap-1 text-emerald-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span> mg
            </span>
            <span className="flex items-center gap-1 text-blue-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span> N (Normal)
            </span>
            <span className="flex items-center gap-1 text-amber-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span> f (Friction)
            </span>
            <span className="flex items-center gap-1 text-red-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-600"></span> F (Applied)
            </span>
          </div>

          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Real-time Kinematics Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] font-mono">
            <div className="text-[10px] text-zinc-500 uppercase font-semibold">Acceleration (a)</div>
            <div className="text-lg font-bold text-black">{state.acc.toFixed(2)} m/s²</div>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] font-mono">
            <div className="text-[10px] text-zinc-500 uppercase font-semibold">Velocity (v)</div>
            <div className="text-lg font-bold text-blue-600">{state.vel.toFixed(2)} m/s</div>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] font-mono">
            <div className="text-[10px] text-zinc-500 uppercase font-semibold">Normal Force (N)</div>
            <div className="text-lg font-bold text-black">{state.normalForce.toFixed(1)} N</div>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] font-mono">
            <div className="text-[10px] text-zinc-500 uppercase font-semibold">Friction Force (f)</div>
            <div className="text-lg font-bold text-amber-600">{Math.abs(state.frictionForce).toFixed(1)} N</div>
          </div>
        </div>
      </div>

      {/* Right Side: Interactive Controls & Formulas Panel */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] flex flex-col gap-4 font-mono">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <h2 className="text-base font-extrabold uppercase text-black">Controllers</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1 bg-black text-white text-xs font-bold rounded border border-black hover:bg-zinc-800 transition-colors"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1 bg-white text-black text-xs font-bold rounded border border-black hover:bg-zinc-100 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Incline Angle (θ):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{thetaDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                value={thetaDeg}
                onChange={(e) => setThetaDeg(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Mass (m):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{mass} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={mass}
                onChange={(e) => setMass(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Applied Force (F):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{appliedForce} N</span>
              </div>
              <input
                type="range"
                min="-150"
                max="150"
                value={appliedForce}
                onChange={(e) => setAppliedForce(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="text-[10px] text-zinc-500 mt-0.5">+ = push up, - = push down</div>
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Static Friction (μ_s):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{muS}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={muS}
                onChange={(e) => setMuS(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Kinetic Friction (μ_k):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{muK}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={muK}
                onChange={(e) => setMuK(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </div>

          {/* Quick Presets */}
          <div className="pt-2 border-t border-zinc-200">
            <span className="text-[11px] font-bold text-zinc-600 block mb-1.5">Presets:</span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => { setThetaDeg(0); setAppliedForce(40); }}
                className="py-1 px-1 bg-zinc-50 hover:bg-zinc-100 border border-black rounded text-[10px] font-bold text-center"
              >
                0° Flat Push
              </button>
              <button
                type="button"
                onClick={() => { setThetaDeg(30); setAppliedForce(0); setMuS(0.6); }}
                className="py-1 px-1 bg-zinc-50 hover:bg-zinc-100 border border-black rounded text-[10px] font-bold text-center"
              >
                30° Static Grip
              </button>
              <button
                type="button"
                onClick={() => { setThetaDeg(45); setAppliedForce(0); setMuS(0.2); setMuK(0.15); }}
                className="py-1 px-1 bg-zinc-50 hover:bg-zinc-100 border border-black rounded text-[10px] font-bold text-center"
              >
                45° Free Slide
              </button>
            </div>
          </div>
        </div>

        {/* Server-Rendered Formula Card */}
        <LawsOfMotionFormulaCard />
      </div>
    </div>
  );
}
