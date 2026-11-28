"use client";

import React, { useEffect, useRef, useState } from "react";
import paper from "paper/dist/paper-core";

export default function PaperStageMeasurement() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [objectLength, setObjectLength] = useState<number>(240); // px
  const [selectedUnit, setSelectedUnit] = useState<"meter" | "foot" | "span" | "custom">("meter");
  const [unitSizePx, setUnitSizePx] = useState<number>(80);

  // Map presets to unit sizes
  const presets = [
    { id: "meter", name: "Standard Meter (u₁ = 80px)", size: 80 },
    { id: "foot", name: "Traditional Foot (u₂ = 40px)", size: 40 },
    { id: "span", name: "Ancient Hand-Span (u₃ = 24px)", size: 24 },
    { id: "custom", name: "Arbitrary Unit (u₄ = 16px)", size: 16 },
  ] as const;

  const handlePreset = (id: typeof selectedUnit, size: number) => {
    setSelectedUnit(id);
    setUnitSizePx(size);
  };

  const count = (objectLength / unitSizePx).toFixed(2);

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

    // Isolate Paper.js scope for this canvas
    const scope = new paper.PaperScope();
    scope.setup(canvas);
    scope.activate();
    scope.view.viewSize = new scope.Size(width, height);

    const startX = 40;
    const rodY = 60;
    const rodHeight = 32;

    // 1. Draw Object Rod using Paper.js Path.Rectangle
    const rodRect = new scope.Path.Rectangle({
      point: [startX, rodY],
      size: [objectLength, rodHeight],
      radius: 4,
      fillColor: new scope.Color(0.96, 0.96, 0.97),
      strokeColor: new scope.Color(0.1, 0.1, 0.1),
      strokeWidth: 2.5,
    });

    // Decorative internal lines on the specimen
    for (let x = startX + 15; x < startX + objectLength - 5; x += 25) {
      new scope.Path.Line({
        from: [x, rodY + 6],
        to: [x + 8, rodY + rodHeight - 6],
        strokeColor: new scope.Color(0.75, 0.75, 0.78),
        strokeWidth: 1.5,
      });
    }

    // Specimen Label
    new scope.PointText({
      point: [startX + objectLength / 2, rodY + rodHeight / 2 + 4],
      content: `Physical Object (Constant Length Q)`,
      justification: "center",
      fillColor: new scope.Color(0.1, 0.1, 0.1),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 11,
    });

    // 2. Dimension measurement arrow above rod
    const dimY = rodY - 18;
    new scope.Path.Line({
      from: [startX, dimY],
      to: [startX + objectLength, dimY],
      strokeColor: new scope.Color(0.15, 0.15, 0.15),
      strokeWidth: 1.5,
    });
    // Left & right extension lines
    new scope.Path.Line({
      from: [startX, dimY - 6],
      to: [startX, rodY + rodHeight + 6],
      strokeColor: new scope.Color(0.6, 0.6, 0.6),
      strokeWidth: 1,
      dashArray: [3, 3],
    });
    new scope.Path.Line({
      from: [startX + objectLength, dimY - 6],
      to: [startX + objectLength, rodY + rodHeight + 6],
      strokeColor: new scope.Color(0.6, 0.6, 0.6),
      strokeWidth: 1,
      dashArray: [3, 3],
    });

    // Text on dimension line
    new scope.PointText({
      point: [startX + objectLength / 2, dimY - 5],
      content: `Q = ${count} × [u]`,
      justification: "center",
      fillColor: new scope.Color(0.15, 0.39, 0.92), // Blue
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 12,
    });

    // 3. Calibration Ruler below the specimen
    const rulerY = rodY + rodHeight + 35;
    const rulerHeight = 45;
    const numUnits = Math.floor(objectLength / unitSizePx);

    // Ruler base bar
    new scope.Path.Rectangle({
      point: [startX, rulerY],
      size: [objectLength, rulerHeight],
      fillColor: new scope.Color(1, 1, 1),
      strokeColor: new scope.Color(0.1, 0.1, 0.1),
      strokeWidth: 2,
    });

    // Unit calibration segments and tick marks
    for (let u = 0; u <= numUnits; u++) {
      const curX = startX + u * unitSizePx;
      if (curX <= startX + objectLength) {
        // Major unit boundary tick
        new scope.Path.Line({
          from: [curX, rulerY],
          to: [curX, rulerY + 22],
          strokeColor: new scope.Color(0.1, 0.1, 0.1),
          strokeWidth: 2,
        });

        // Unit index label
        new scope.PointText({
          point: [curX, rulerY + 36],
          content: `${u} u`,
          justification: "center",
          fillColor: new scope.Color(0.2, 0.2, 0.2),
          fontFamily: "monospace",
          fontSize: 10,
          fontWeight: "bold",
        });

        // Subdivisions (half-unit ticks)
        const midX = curX + unitSizePx / 2;
        if (midX < startX + objectLength) {
          new scope.Path.Line({
            from: [midX, rulerY],
            to: [midX, rulerY + 12],
            strokeColor: new scope.Color(0.5, 0.5, 0.5),
            strokeWidth: 1.2,
          });
        }

        // Bracket indicating unit size for the first segment
        if (u === 0 && numUnits >= 1) {
          const bracketY = rulerY + rulerHeight + 14;
          new scope.Path.Line({
            from: [startX, bracketY],
            to: [startX + unitSizePx, bracketY],
            strokeColor: new scope.Color(0.85, 0.25, 0.2), // Red
            strokeWidth: 2,
          });
          new scope.Path.Line({
            from: [startX, bracketY - 4],
            to: [startX, bracketY + 4],
            strokeColor: new scope.Color(0.85, 0.25, 0.2),
            strokeWidth: 2,
          });
          new scope.Path.Line({
            from: [startX + unitSizePx, bracketY - 4],
            to: [startX + unitSizePx, bracketY + 4],
            strokeColor: new scope.Color(0.85, 0.25, 0.2),
            strokeWidth: 2,
          });
          new scope.PointText({
            point: [startX + unitSizePx / 2, bracketY + 16],
            content: `Unit Size u = ${unitSizePx}px`,
            justification: "center",
            fillColor: new scope.Color(0.85, 0.25, 0.2),
            fontFamily: "monospace",
            fontSize: 10,
            fontWeight: "bold",
          });
        }
      }
    }

    // Remainder indicator if fractional
    const remainderPx = objectLength - numUnits * unitSizePx;
    if (remainderPx > 1) {
      new scope.Path.Rectangle({
        point: [startX + numUnits * unitSizePx, rulerY],
        size: [remainderPx, rulerHeight],
        fillColor: new scope.Color(0.95, 0.85, 0.85),
      });
    }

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
  }, [objectLength, unitSizePx]);

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      {/* Interactive Canvas Stage */}
      <div className="relative w-full h-[250px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2.5 right-3 text-[10px] bg-zinc-100 px-2 py-0.5 rounded border border-black font-bold">
          Vector Stage: Paper.js
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000] text-xs">
        <div>
          <span className="font-bold block mb-1.5 text-black">
            Choose Standard Unit Size (u):
          </span>
          <div className="grid grid-cols-2 gap-2">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePreset(p.id, p.size)}
                className={`px-2.5 py-1.5 rounded border text-left font-bold transition-all ${
                  selectedUnit === p.id
                    ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                    : "bg-white text-zinc-800 border-zinc-300 hover:border-black"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between font-bold mb-1.5">
            <span>Specimen Length:</span>
            <span className="bg-zinc-200 px-2 py-0.5 rounded border border-black text-black">
              {objectLength} px
            </span>
          </div>
          <input
            type="range"
            min="120"
            max="380"
            value={objectLength}
            onChange={(e) => setObjectLength(Number(e.target.value))}
            className="w-full accent-black cursor-pointer mb-2"
          />

          <div className="p-2 bg-white rounded border border-zinc-300 text-[11px] space-y-0.5">
            <div>
              <span className="text-zinc-500">Law of Measurement:</span>{" "}
              <span className="font-extrabold text-blue-700">Q = n₁ u₁ = n₂ u₂</span>
            </div>
            <div>
              Numerical Value <span className="font-bold">n = {count}</span> units.
              Larger unit <span className="font-bold">u</span> ⟹ smaller count <span className="font-bold">n</span>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

