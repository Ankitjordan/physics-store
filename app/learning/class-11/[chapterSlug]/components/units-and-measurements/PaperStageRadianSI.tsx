"use client";

import React, { useEffect, useRef, useState } from "react";
import paper from "paper/dist/paper-core";

export default function PaperStageRadianSI() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angleDeg, setAngleDeg] = useState<number>(57.3); // 1 radian by default!
  const [radiusPx, setRadiusPx] = useState<number>(85);

  const angleRad = (angleDeg * Math.PI) / 180;
  const arcLength = (radiusPx * angleRad).toFixed(1);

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

    const centerX = width * 0.45;
    const centerY = height * 0.52;
    const center = new scope.Point(centerX, centerY);

    // 1. Full reference circle (dashed light stroke)
    new scope.Path.Circle({
      center,
      radius: radiusPx,
      strokeColor: new scope.Color(0.85, 0.85, 0.88),
      strokeWidth: 1.5,
      dashArray: [4, 4],
    });

    // 2. Base reference radius (horizontal baseline at 0 deg)
    new scope.Path.Line({
      from: center,
      to: [centerX + radiusPx, centerY],
      strokeColor: new scope.Color(0.1, 0.1, 0.1),
      strokeWidth: 2.2,
    });

    // Baseline label
    new scope.PointText({
      point: [centerX + radiusPx / 2, centerY + 18],
      content: `Radius R = ${radiusPx}px`,
      justification: "center",
      fillColor: new scope.Color(0.4, 0.4, 0.4),
      fontFamily: "monospace",
      fontSize: 10,
      fontWeight: "bold",
    });

    // 3. Swept terminal radius
    const endX = centerX + radiusPx * Math.cos(-angleRad);
    const endY = centerY + radiusPx * Math.sin(-angleRad);
    new scope.Path.Line({
      from: center,
      to: [endX, endY],
      strokeColor: new scope.Color(0.15, 0.39, 0.92), // Blue
      strokeWidth: 2.5,
    });

    // 4. Sector wedge fill using Paper.js Path
    const sector = new scope.Path();
    sector.add(center);
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const a = (-angleRad * i) / steps;
      sector.add(new scope.Point(centerX + radiusPx * Math.cos(a), centerY + radiusPx * Math.sin(a)));
    }
    sector.closePath();
    sector.fillColor = new scope.Color(0.15, 0.39, 0.92, 0.12);

    // 5. Highlighted Subtended Arc (s)
    const arcPath = new scope.Path();
    for (let i = 0; i <= steps; i++) {
      const a = (-angleRad * i) / steps;
      arcPath.add(new scope.Point(centerX + (radiusPx + 2) * Math.cos(a), centerY + (radiusPx + 2) * Math.sin(a)));
    }
    arcPath.strokeColor = new scope.Color(0.85, 0.25, 0.2); // Red
    arcPath.strokeWidth = 3.5;

    // Arc length label placed midpoint along arc
    const midAngle = -angleRad / 2;
    const arcLabelDist = radiusPx + 24;
    new scope.PointText({
      point: [centerX + arcLabelDist * Math.cos(midAngle), centerY + arcLabelDist * Math.sin(midAngle) + 4],
      content: `Arc s = ${arcLength}px`,
      justification: "center",
      fillColor: new scope.Color(0.85, 0.25, 0.2),
      fontFamily: "monospace",
      fontSize: 11,
      fontWeight: "bold",
    });

    // 6. Center Angle Arc
    const innerArcR = 30;
    const angleArc = new scope.Path();
    for (let i = 0; i <= 20; i++) {
      const a = (-angleRad * i) / 20;
      angleArc.add(new scope.Point(centerX + innerArcR * Math.cos(a), centerY + innerArcR * Math.sin(a)));
    }
    angleArc.strokeColor = new scope.Color(0.1, 0.1, 0.1);
    angleArc.strokeWidth = 1.8;

    // Center pivot point
    new scope.Path.Circle({
      center,
      radius: 4,
      fillColor: new scope.Color(0, 0, 0),
    });
    new scope.PointText({
      point: [centerX - 10, centerY + 5],
      content: "O",
      fillColor: new scope.Color(0, 0, 0),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 12,
    });

    // Angle theta label
    const thetaLabelDist = innerArcR + 14;
    new scope.PointText({
      point: [centerX + thetaLabelDist * Math.cos(midAngle), centerY + thetaLabelDist * Math.sin(midAngle) + 4],
      content: `θ = ${(angleRad).toFixed(2)} rad`,
      justification: "center",
      fillColor: new scope.Color(0.1, 0.1, 0.1),
      fontFamily: "monospace",
      fontSize: 10,
      fontWeight: "bold",
    });

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      (scope.project as unknown as { draw: (ctx: CanvasRenderingContext2D, matrix: paper.Matrix, pixelRatio: number, view: paper.View) => void }).draw(ctx, new scope.Matrix(), 1, scope.view);
      ctx.restore();
    }

    return () => {
      scope.project?.clear();
    };
  }, [angleDeg, radiusPx]);

  const isOneRadian = Math.abs(angleDeg - 57.3) < 1.0;

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      {/* Canvas */}
      <div className="relative w-full h-[250px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2.5 right-3 text-[10px] bg-zinc-100 px-2 py-0.5 rounded border border-black font-bold">
          Supplementary Unit: Plane Angle
        </div>

        {/* 1 Radian Special Badge */}
        {isOneRadian && (
          <div className="absolute top-3 left-3 bg-red-100 text-red-900 border-2 border-red-600 px-2.5 py-1 rounded text-[11px] font-bold shadow-[2px_2px_0px_#dc2626]">
            ★ 1 Radian: Arc Length (s) equals Radius (R)!
          </div>
        )}
      </div>

      {/* Controllers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000] text-xs">
        <div>
          <div className="flex justify-between font-bold mb-1 text-black">
            <span>Subtended Angle θ (Degrees):</span>
            <span className="bg-zinc-200 px-2 py-0.5 rounded border border-black">
              {angleDeg.toFixed(1)}° ({angleRad.toFixed(2)} rad)
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="360"
            step="1"
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-black cursor-pointer mb-3"
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAngleDeg(57.3)}
              className="px-2.5 py-1 bg-white border border-black rounded font-bold hover:bg-zinc-100 transition-colors shadow-[1px_1px_0px_#000]"
            >
              Set 1 Radian (57.3°)
            </button>
            <button
              type="button"
              onClick={() => setAngleDeg(180)}
              className="px-2.5 py-1 bg-white border border-black rounded font-bold hover:bg-zinc-100 transition-colors shadow-[1px_1px_0px_#000]"
            >
              Set π rad (180°)
            </button>
            <button
              type="button"
              onClick={() => setAngleDeg(360)}
              className="px-2.5 py-1 bg-white border border-black rounded font-bold hover:bg-zinc-100 transition-colors shadow-[1px_1px_0px_#000]"
            >
              Set 2π rad (360°)
            </button>
          </div>
        </div>

        <div className="p-3 bg-white rounded border border-zinc-300 text-[11px] space-y-1.5 flex flex-col justify-center">
          <div className="font-extrabold text-black">
            Definition of Radian (Plane Angle):
          </div>
          <div>
            <span className="font-bold text-red-600">θ = s / R</span> — Ratio of arc length to radius. Since both are lengths, radian is a <span className="font-bold underline">dimensionless quantity</span> with dimensions [M⁰ L⁰ T⁰].
          </div>
          <div className="pt-1 border-t border-zinc-200 text-zinc-600 text-[10px]">
            • Solid Angle (Steradian): Ω = A / R², max value over entire sphere is 4π sr (steradians).
          </div>
        </div>
      </div>
    </div>
  );
}

