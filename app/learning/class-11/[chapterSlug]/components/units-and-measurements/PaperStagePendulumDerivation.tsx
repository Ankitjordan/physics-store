"use client";

import React, { useEffect, useRef, useState } from "react";
import paper from "paper/dist/paper-core";

export default function PaperStagePendulumDerivation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lengthM, setLengthM] = useState<number>(1.0); // 0.4 to 2.0 m
  const [gravity, setGravity] = useState<number>(9.8); // 9.8 m/s^2
  const [bobMass, setBobMass] = useState<number>(1.0); // 0.2 to 5.0 kg
  const animFrameRef = useRef<number | null>(null);

  const periodSec = 2 * Math.PI * Math.sqrt(lengthM / gravity);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    const width = container?.clientWidth || 600;
    const height = 250;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const scope = new paper.PaperScope();
    scope.setup(canvas);
    scope.activate();
    scope.view.viewSize = new scope.Size(width, height);

    const ctx = canvas.getContext("2d");

    const pivotX = width * 0.35;
    const pivotY = 30;
    const scalePxPerM = 75;
    const stringLenPx = lengthM * scalePxPerM;
    const bobRadiusPx = 10 + Math.cbrt(bobMass) * 4;

    // Ceiling support
    new scope.Path.Line({
      from: [pivotX - 50, pivotY],
      to: [pivotX + 50, pivotY],
      strokeColor: new scope.Color(0.1, 0.1, 0.1),
      strokeWidth: 3,
    });
    // Ceiling hatching
    for (let x = pivotX - 40; x < pivotX + 45; x += 10) {
      new scope.Path.Line({
        from: [x, pivotY],
        to: [x + 8, pivotY - 8],
        strokeColor: new scope.Color(0.6, 0.6, 0.6),
        strokeWidth: 1.2,
      });
    }

    // Pivot pin
    new scope.Path.Circle({
      center: [pivotX, pivotY],
      radius: 4,
      fillColor: new scope.Color(0, 0, 0),
    });

    // Vertical dashed equilibrium line
    new scope.Path.Line({
      from: [pivotX, pivotY],
      to: [pivotX, pivotY + stringLenPx + 20],
      strokeColor: new scope.Color(0.8, 0.8, 0.85),
      strokeWidth: 1.5,
      dashArray: [4, 4],
    });

    // Dynamic Pendulum String and Bob
    const stringPath = new scope.Path.Line({
      from: [pivotX, pivotY],
      to: [pivotX, pivotY + stringLenPx],
      strokeColor: new scope.Color(0.1, 0.1, 0.1),
      strokeWidth: 2,
    });

    const bobCircle = new scope.Path.Circle({
      center: [pivotX, pivotY + stringLenPx],
      radius: bobRadiusPx,
      fillColor: new scope.Color(0.95, 0.95, 0.98),
      strokeColor: new scope.Color(0.1, 0.1, 0.1),
      strokeWidth: 2.2,
    });

    const bobLabel = new scope.PointText({
      point: [pivotX, pivotY + stringLenPx + 4],
      content: `${bobMass}kg`,
      justification: "center",
      fillColor: new scope.Color(0.1, 0.1, 0.1),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 9,
    });

    let startTime = performance.now();
    const maxAngleRad = 0.28; // ~16 deg

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const omega = Math.sqrt(gravity / lengthM);
      const theta = maxAngleRad * Math.cos(omega * elapsed);

      const bobX = pivotX + stringLenPx * Math.sin(theta);
      const bobY = pivotY + stringLenPx * Math.cos(theta);

      // Update string
      stringPath.segments[1].point = new scope.Point(bobX, bobY);
      // Update bob
      bobCircle.position = new scope.Point(bobX, bobY);
      bobLabel.position = new scope.Point(bobX, bobY + 3);

      if (ctx) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);
        (scope.project as unknown as { draw: (ctx: CanvasRenderingContext2D, matrix: paper.Matrix, pixelRatio: number, view: paper.View) => void }).draw(ctx, new scope.Matrix(), 1, scope.view);
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      scope.project?.clear();
    };
  }, [lengthM, gravity, bobMass]);

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      {/* Canvas */}
      <div className="relative w-full h-[250px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2.5 right-3 text-[10px] bg-zinc-100 px-2 py-0.5 rounded border border-black font-bold">
          Animated Vector Pendulum: Paper.js
        </div>

        {/* Live Period Banner */}
        <div className="absolute top-3 left-4 bg-white/95 border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_#000] text-xs font-bold">
          Calculated Period: <span className="text-emerald-700 font-extrabold text-sm ml-1">{periodSec.toFixed(2)} s</span>
        </div>

        {/* Deduction Sidebar inside Canvas */}
        <div className="absolute bottom-3 right-4 bg-zinc-50/95 border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000] text-[11px] max-w-[260px]">
          <div className="font-extrabold text-blue-700 mb-1">
            Dimensional Deduction:
          </div>
          <div className="space-y-0.5 text-zinc-800 text-[10px]">
            <div>• T ∝ m^a · L^b · g^c</div>
            <div>• [M⁰L⁰T¹] = [M]^a [L]^b [LT⁻²]^c</div>
            <div>• a = 0 ⟹ <span className="font-bold text-red-600">Mass has 0 effect!</span></div>
            <div>• c = −½,  b = +½</div>
            <div className="font-bold text-black pt-1 border-t border-zinc-200">
              ⟹ T = 2π √(L / g)
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000] text-xs">
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>String Length (L):</span>
            <span className="bg-zinc-200 px-1.5 py-0.5 rounded border border-black">{lengthM.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.4"
            max="2.0"
            step="0.05"
            value={lengthM}
            onChange={(e) => setLengthM(Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <span className="text-[10px] text-zinc-500">Period scales with √L</span>
        </div>

        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Local Gravity (g):</span>
            <span className="bg-zinc-200 px-1.5 py-0.5 rounded border border-black">{gravity.toFixed(1)} m/s²</span>
          </div>
          <input
            type="range"
            min="1.6"
            max="25.0"
            step="0.2"
            value={gravity}
            onChange={(e) => setGravity(Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <span className="text-[10px] text-zinc-500">Moon (1.6) ↔ Earth (9.8) ↔ Jupiter (24.8)</span>
        </div>

        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Bob Mass (m):</span>
            <span className="bg-zinc-200 px-1.5 py-0.5 rounded border border-black">{bobMass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="5.0"
            step="0.2"
            value={bobMass}
            onChange={(e) => setBobMass(Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <span className="text-[10px] text-red-600 font-bold">Watch: Period remains completely unchanged!</span>
        </div>
      </div>
    </div>
  );
}

