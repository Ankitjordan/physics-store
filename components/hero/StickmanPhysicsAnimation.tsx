"use client";

import React, { useEffect, useRef, useState } from "react";

export const StickmanPhysicsAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(45);
  const [launchSpeed, setLaunchSpeed] = useState(65);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;
    const g = 60; // visual gravity

    const render = () => {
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

      // Coordinates
      const groundY = height - 35;
      const originX = 65;
      const cliffHeight = 45;
      const launchY = groundY - cliffHeight;

      // Draw Ground
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(10, groundY);
      ctx.lineTo(width - 10, groundY);
      ctx.stroke();

      // Ground hatching
      for (let x = 20; x < width - 15; x += 15) {
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x - 8, groundY + 10);
        ctx.stroke();
      }

      // Draw small cliff/pedestal
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(originX - 45, launchY, 50, cliffHeight);
      ctx.strokeRect(originX - 45, launchY, 50, cliffHeight);

      // Cliff hatching
      for (let y = launchY + 10; y < groundY; y += 12) {
        ctx.beginPath();
        ctx.moveTo(originX - 45, y);
        ctx.lineTo(originX + 5, y);
        ctx.strokeStyle = "#e5e7eb";
        ctx.stroke();
      }

      // Stickman at pedestal
      const smX = originX - 25;
      const smY = launchY - 32;

      // Stickman Head
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 2;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(smX, smY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Stickman Eyes (excited look forward)
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(smX + 4, smY - 2, 1.5, 0, Math.PI * 2);
      ctx.fill();
      // Smile
      ctx.beginPath();
      ctx.arc(smX + 3, smY + 1, 4, 0.1 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();

      // Stickman Body
      ctx.beginPath();
      ctx.moveTo(smX, smY + 9);
      ctx.lineTo(smX, smY + 28);
      ctx.stroke();

      // Stickman Legs
      ctx.beginPath();
      ctx.moveTo(smX, smY + 28);
      ctx.lineTo(smX - 7, launchY);
      ctx.moveTo(smX, smY + 28);
      ctx.lineTo(smX + 7, launchY);
      ctx.stroke();

      // Stickman Arms holding launcher
      const rad = (angle * Math.PI) / 180;
      const barrelLen = 22;
      const barrelEndX = originX + Math.cos(rad) * barrelLen;
      const barrelEndY = launchY - Math.sin(rad) * barrelLen;

      ctx.beginPath();
      ctx.moveTo(smX, smY + 15);
      ctx.lineTo(originX, launchY - 8);
      ctx.stroke();

      // Launcher barrel
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(originX - 5, launchY);
      ctx.lineTo(barrelEndX, barrelEndY);
      ctx.stroke();

      // Angle arc & text
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.arc(originX - 5, launchY, 26, -rad, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = "bold 11px monospace";
      ctx.fillStyle = "#000000";
      ctx.fillText(`${angle}°`, originX + 26, launchY - 6);

      // Trajectory calculation
      const radLaunch = (angle * Math.PI) / 180;
      const ux = launchSpeed * Math.cos(radLaunch);
      const uy = launchSpeed * Math.sin(radLaunch);

      // Solve for flight time until groundY
      // y(t) = launchY - (uy * t - 0.5 * g * t^2) = groundY
      // 0.5 * g * t^2 - uy * t + (groundY - launchY) = 0
      const A = 0.5 * g;
      const B = -uy;
      const C = -(groundY - launchY);
      const discriminant = B * B - 4 * A * C;
      const tTotal = discriminant >= 0 ? (-B + Math.sqrt(discriminant)) / (2 * A) : 2.5;

      // Draw dashed trajectory curve
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "#9ca3af";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const steps = 60;
      for (let s = 0; s <= steps; s++) {
        const simT = (s / steps) * tTotal;
        const px = originX + ux * simT * 3.8;
        const py = launchY - (uy * simT - 0.5 * g * simT * simT) * 3.8;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Flight loop simulation
      t += 0.016;
      const loopTime = tTotal + 0.6; // pause at landing
      const currentFlightT = t % loopTime;

      if (currentFlightT <= tTotal) {
        const ballT = currentFlightT;
        const ballX = originX + ux * ballT * 3.8;
        const ballY = launchY - (uy * ballT - 0.5 * g * ballT * ballT) * 3.8;
        const currentVx = ux;
        const currentVy = uy - g * ballT;

        // Draw projectile ball
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ballX, ballY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Vector Vx (Horizontal in Blue)
        const vxScale = 0.45;
        const vyScale = 0.45;
        ctx.strokeStyle = "#2563eb"; // blue
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ballX, ballY);
        ctx.lineTo(ballX + currentVx * vxScale, ballY);
        ctx.stroke();
        // Arrow head for vx
        ctx.fillStyle = "#2563eb";
        ctx.beginPath();
        ctx.arc(ballX + currentVx * vxScale, ballY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Vector Vy (Vertical in Emerald)
        ctx.strokeStyle = "#059669"; // emerald
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ballX, ballY);
        ctx.lineTo(ballX, ballY - currentVy * vyScale);
        ctx.stroke();
        // Arrow head for vy
        ctx.fillStyle = "#059669";
        ctx.beginPath();
        ctx.arc(ballX, ballY - currentVy * vyScale, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Vector Legend Tag on Ball
        ctx.font = "9px monospace";
        ctx.fillStyle = "#000000";
        ctx.fillText(`v(${Math.round(currentVx)}, ${Math.round(currentVy)})`, ballX + 9, ballY - 9);
      } else {
        // Landing dust poof effect
        const landX = originX + ux * tTotal * 3.8;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 1.5;
        for (let a = 0; a < 5; a++) {
          const angleOffset = (a * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(landX, groundY);
          ctx.lineTo(landX + Math.cos(angleOffset) * 12, groundY - Math.sin(angleOffset) * 10);
          ctx.stroke();
        }
      }


      // Top label badge
      ctx.fillStyle = "#18181b";
      ctx.font = "bold 10px monospace";
      ctx.fillText("INTERACTIVE KINEMATICS SIMULATION", 14, 20);

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [angle, launchSpeed]);

  return (
    <div className="relative w-full border-2 border-black bg-white rounded shadow-[4px_4px_0px_#000] p-4 flex flex-col">
      <div className="flex items-center justify-between pb-3 border-b-2 border-black mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-black"></span>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-black">
            Stickman Physics Lab
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-mono">
          <span className="flex items-center gap-1 text-blue-600 font-bold">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span> uₓ
          </span>
          <span className="flex items-center gap-1 text-emerald-600 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span> uᵧ
          </span>
          <span className="flex items-center gap-1 text-red-600 font-bold">
            <span className="w-2 h-2 rounded-full bg-red-600"></span> Ball
          </span>
        </div>
      </div>

      <div className="relative w-full h-[230px] bg-zinc-50 border border-zinc-200 rounded overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Calculated Kinematics Metric Readouts */}
      <div className="grid grid-cols-3 gap-2 mt-2 py-1.5 px-2 bg-zinc-100 rounded border border-zinc-200 text-center font-mono text-[10px]">
        <div>
          <span className="text-zinc-500 block">Flight Time (T)</span>
          <span className="font-bold text-black">{((2 * launchSpeed * Math.sin((angle * Math.PI) / 180)) / 9.8).toFixed(1)}s</span>
        </div>
        <div>
          <span className="text-zinc-500 block">Max Height (H)</span>
          <span className="font-bold text-black">{((launchSpeed * launchSpeed * Math.sin((angle * Math.PI) / 180) ** 2) / (2 * 9.8)).toFixed(0)}m</span>
        </div>
        <div>
          <span className="text-zinc-500 block">Range (R)</span>
          <span className="font-bold text-black">{((launchSpeed * launchSpeed * Math.sin((2 * angle * Math.PI) / 180)) / 9.8).toFixed(0)}m</span>
        </div>
      </div>

      {/* Quick Presets Row */}
      <div className="flex items-center gap-1.5 mt-2.5">
        <span className="text-[10px] font-mono font-bold text-zinc-500 mr-1">Presets:</span>
        <button
          type="button"
          onClick={() => { setAngle(45); setLaunchSpeed(65); }}
          className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${angle === 45 ? "bg-black text-white border-black font-bold" : "bg-white text-zinc-700 border-zinc-300 hover:border-black"}`}
        >
          45° Max Range
        </button>
        <button
          type="button"
          onClick={() => { setAngle(60); setLaunchSpeed(70); }}
          className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${angle === 60 ? "bg-black text-white border-black font-bold" : "bg-white text-zinc-700 border-zinc-300 hover:border-black"}`}
        >
          60° High Lob
        </button>
        <button
          type="button"
          onClick={() => { setAngle(30); setLaunchSpeed(60); }}
          className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${angle === 30 ? "bg-black text-white border-black font-bold" : "bg-white text-zinc-700 border-zinc-300 hover:border-black"}`}
        >
          30° Flat Shot
        </button>
      </div>

      {/* Interactive Sliders for Hero stickman preview */}
      <div className="grid grid-cols-2 gap-4 mt-3 pt-2 border-t border-zinc-200">
        <div>
          <div className="flex justify-between text-[11px] font-mono font-bold mb-1">
            <span>Angle (θ):</span>
            <span className="text-black bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{angle}°</span>
          </div>
          <input
            type="range"
            min="15"
            max="75"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-black cursor-pointer h-1.5 bg-zinc-200 rounded"
          />
        </div>
        <div>
          <div className="flex justify-between text-[11px] font-mono font-bold mb-1">
            <span>Velocity (u):</span>
            <span className="text-black bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{launchSpeed} m/s</span>
          </div>
          <input
            type="range"
            min="40"
            max="80"
            value={launchSpeed}
            onChange={(e) => setLaunchSpeed(Number(e.target.value))}
            className="w-full accent-black cursor-pointer h-1.5 bg-zinc-200 rounded"
          />
        </div>
      </div>
    </div>
  );
};

