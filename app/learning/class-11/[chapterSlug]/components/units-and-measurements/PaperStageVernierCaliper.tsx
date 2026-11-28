"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export default function PaperStageVernierCaliper() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const initialThicknessRef = useRef<number>(24.6);

  // Object thickness in mm (from 0.0 to 45.0 mm)
  const [objectThickness, setObjectThickness] = useState<number>(24.6);
  // Zero error selection in mm: 0, +0.2, or -0.2
  const [zeroError, setZeroError] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Derived caliper values (Least Count = 0.1 mm)
  const totalObserved = Math.max(0, objectThickness + zeroError);
  const msr = Math.floor(totalObserved);
  const remainder = totalObserved - msr;
  // VSR is division 0..9 closest to remainder / 0.1
  const vsr = Math.min(9, Math.max(0, Math.round(remainder * 10)));
  const calculatedReading = msr + vsr * 0.1 - zeroError;
  const percentageError = (0.05 / Math.max(0.1, objectThickness)) * 100;

  // Native Canvas 2D Render Engine
  const drawCaliper = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 760;
    const height = 350;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // 1. Subtle Paper Drafting Grid Background
    ctx.strokeStyle = "#f4f4f5";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 25) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Geometry layout
    const originX = Math.max(90, Math.min(130, width * 0.15)); // Main scale 0 position
    const mainScaleY = 62;
    const barHeight = 44;
    const pxPerMm = Math.max(4.8, Math.min(6.8, (width - originX - 85) / 72));
    const maxMainMm = Math.min(75, Math.floor((width - originX - 40) / pxPerMm));

    // Slider position
    const sliderLeftX = originX + totalObserved * pxPerMm;

    // 2. MEASURED OBJECT (Cylinder specimen between external jaws)
    if (totalObserved > 0.05) {
      const objW = sliderLeftX - originX;
      const objH = 68;
      const objY = mainScaleY + barHeight + 20;

      // Specimen metallic cylinder gradient
      const objGrad = ctx.createLinearGradient(originX, objY, originX + objW, objY);
      objGrad.addColorStop(0, "#fbbf24");
      objGrad.addColorStop(0.3, "#fde68a");
      objGrad.addColorStop(0.7, "#f59e0b");
      objGrad.addColorStop(1, "#d97706");

      ctx.fillStyle = objGrad;
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(originX, objY, objW, objH, 4);
      ctx.fill();
      ctx.stroke();

      // Mechanical cross hatch lines on object
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(originX, objY, objW, objH, 4);
      ctx.clip();
      ctx.strokeStyle = "rgba(180, 83, 9, 0.25)";
      ctx.lineWidth = 1.5;
      for (let hx = originX - objH; hx < originX + objW + objH; hx += 12) {
        ctx.beginPath();
        ctx.moveTo(hx, objY);
        ctx.lineTo(hx + objH, objY + objH);
        ctx.stroke();
      }
      ctx.restore();

      // Specimen Label
      if (objW > 35) {
        ctx.fillStyle = "#78350f";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText("OBJECT", originX + objW / 2, objY + objH / 2 - 4);
        ctx.font = "bold 11px monospace";
        ctx.fillText(`${objectThickness.toFixed(1)} mm`, originX + objW / 2, objY + objH / 2 + 10);
      }
    }

    // 3. MAIN SCALE BEAM (Steel Fixed Bar)
    const beamGrad = ctx.createLinearGradient(0, mainScaleY, 0, mainScaleY + barHeight);
    beamGrad.addColorStop(0, "#f8fafc");
    beamGrad.addColorStop(0.5, "#ffffff");
    beamGrad.addColorStop(1, "#e2e8f0");

    ctx.fillStyle = beamGrad;
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(originX - 45, mainScaleY, width - originX + 35, barHeight, 2);
    ctx.fill();
    ctx.stroke();

    // 4. MAIN FIXED LEFT JAW
    // Lower external fixed jaw
    ctx.fillStyle = "#f1f5f9";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(originX - 45, mainScaleY);
    ctx.lineTo(originX, mainScaleY);
    ctx.lineTo(originX, mainScaleY + barHeight + 115); // Measuring face
    ctx.lineTo(originX - 22, mainScaleY + barHeight + 115);
    ctx.lineTo(originX - 45, mainScaleY + barHeight + 45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Upper internal fixed jaw
    ctx.beginPath();
    ctx.moveTo(originX - 45, mainScaleY);
    ctx.lineTo(originX, mainScaleY);
    ctx.lineTo(originX, mainScaleY - 42); // Upper measuring face
    ctx.lineTo(originX - 22, mainScaleY - 42);
    ctx.lineTo(originX - 45, mainScaleY - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Blue reference guideline along fixed external jaw face
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(originX, mainScaleY);
    ctx.lineTo(originX, mainScaleY + barHeight + 115);
    ctx.stroke();

    // 5. MAIN SCALE GRADUATIONS (Millimeters & Centimeters)
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";

    for (let mm = 0; mm <= maxMainMm; mm++) {
      const mx = originX + mm * pxPerMm;
      if (mx > width - 15) break;

      const isCm = mm % 10 === 0;
      const isHalfCm = mm % 5 === 0 && !isCm;
      const tickLen = isCm ? 18 : isHalfCm ? 12 : 7;

      ctx.strokeStyle = isCm ? "#000000" : "#3f3f46";
      ctx.lineWidth = isCm ? 1.5 : 1;
      ctx.beginPath();
      ctx.moveTo(mx, mainScaleY + barHeight);
      ctx.lineTo(mx, mainScaleY + barHeight - tickLen);
      ctx.stroke();

      if (isCm) {
        ctx.fillStyle = "#09090b";
        ctx.fillText(`${mm / 10}`, mx, mainScaleY + 16);
      }
    }

    // Main scale units label
    ctx.fillStyle = "#71717a";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "left";
    ctx.fillText("cm (Main Scale: 1 div = 1 mm)", originX + 5, mainScaleY + 28);

    // 6. SLIDING VERNIER UNIT (Draggable Assembly)
    const vernierWidth = 10 * 0.9 * pxPerMm + 24;

    // Sliding Upper & Lower Jaws
    ctx.save();
    // Warm slight metallic tint for moving slider
    ctx.fillStyle = isDraggingRef.current ? "#fef9c3" : "#fef08a";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;

    // Lower movable external jaw
    ctx.beginPath();
    ctx.moveTo(sliderLeftX, mainScaleY + barHeight);
    ctx.lineTo(sliderLeftX, mainScaleY + barHeight + 115); // Measuring face
    ctx.lineTo(sliderLeftX + 22, mainScaleY + barHeight + 115);
    ctx.lineTo(sliderLeftX + vernierWidth, mainScaleY + barHeight + 50);
    ctx.lineTo(sliderLeftX + vernierWidth, mainScaleY + barHeight);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Upper movable internal jaw
    ctx.beginPath();
    ctx.moveTo(sliderLeftX, mainScaleY);
    ctx.lineTo(sliderLeftX, mainScaleY - 42); // Upper measuring face
    ctx.lineTo(sliderLeftX + 22, mainScaleY - 42);
    ctx.lineTo(sliderLeftX + vernierWidth, mainScaleY - 10);
    ctx.lineTo(sliderLeftX + vernierWidth, mainScaleY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Thumb Grip knurled handle
    const gripW = Math.max(65, vernierWidth - 8);
    const gripH = 26;
    const gripX = sliderLeftX + 4;
    const gripY = mainScaleY + barHeight + 40;

    ctx.fillStyle = isDraggingRef.current ? "#fde047" : "#fef08a";
    ctx.strokeStyle = "#ca8a04";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(gripX, gripY, gripW, gripH, 3);
    ctx.fill();
    ctx.stroke();

    // Knurled ridges
    ctx.strokeStyle = "#a16207";
    ctx.lineWidth = 1.5;
    for (let gx = gripX + 8; gx < gripX + gripW - 6; gx += 5) {
      ctx.beginPath();
      ctx.moveTo(gx, gripY + 4);
      ctx.lineTo(gx, gripY + gripH - 4);
      ctx.stroke();
    }

    // Drag Prompt Text on Slider
    ctx.fillStyle = "#854d0e";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";
    ctx.fillText("◄ DRAG JAW ►", gripX + gripW / 2, gripY + gripH + 14);

    // 7. VERNIER SCALE GRADUATION WINDOW
    const vernierBoxW = 10 * 0.9 * pxPerMm + 6;
    const vernierBoxH = 32;
    const vernierBoxX = sliderLeftX;
    const vernierBoxY = mainScaleY + barHeight + 2;

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(vernierBoxX, vernierBoxY, vernierBoxW, vernierBoxH, 2);
    ctx.fill();
    ctx.stroke();

    // Vernier Scale Lines (10 divisions = 9 mm)
    const vernierPxPerDiv = 0.9 * pxPerMm;
    const coincidentVernierX = sliderLeftX + vsr * vernierPxPerDiv;

    for (let v = 0; v <= 10; v++) {
      const vx = sliderLeftX + v * vernierPxPerDiv;
      const isCoincident = v === vsr;
      const tickH = v === 0 || v === 5 || v === 10 ? 14 : 9;

      ctx.strokeStyle = isCoincident ? "#16a34a" : "#18181b";
      ctx.lineWidth = isCoincident ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(vx, vernierBoxY);
      ctx.lineTo(vx, vernierBoxY + tickH);
      ctx.stroke();

      if (v === 0 || v === 5 || v === 10) {
        ctx.fillStyle = isCoincident ? "#15803d" : "#52525b";
        ctx.font = isCoincident ? "bold 9px monospace" : "8px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${v}`, vx, vernierBoxY + 24);
      }
    }
    ctx.restore();

    // 8. COINCIDENCE POINTER & CALLOUT TAG
    // Vertical green alignment line
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(coincidentVernierX, mainScaleY + barHeight - 16);
    ctx.lineTo(coincidentVernierX, mainScaleY + barHeight + 20);
    ctx.stroke();

    // Alignment pulse circle
    ctx.fillStyle = "rgba(34, 197, 94, 0.35)";
    ctx.beginPath();
    ctx.arc(coincidentVernierX, mainScaleY + barHeight, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Coincidence badge below slider
    const badgeY = mainScaleY + barHeight + 82;
    const badgeW = 90;
    const badgeH = 18;
    ctx.fillStyle = "#dcfce7";
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(coincidentVernierX - badgeW / 2, badgeY, badgeW, badgeH, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#15803d";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`VSR = ${vsr} ALIGNED`, coincidentVernierX, badgeY + 12);

    // 9. ON-CANVAS HUD SUMMARY BAR (Fixed at bottom)
    const hudY = height - 44;
    const hudH = 36;
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(14, hudY, width - 28, hudH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`MSR: ${msr} mm   |   VSR: ${vsr} div (× 0.1 = ${(vsr * 0.1).toFixed(1)} mm)`, 26, hudY + 15);

    ctx.fillStyle = "#15803d";
    ctx.font = "bold 10px monospace";
    ctx.fillText(`Reading = ${msr} + ${(vsr * 0.1).toFixed(1)} = ${(msr + vsr * 0.1).toFixed(1)} mm`, 26, hudY + 28);

    const totalTextX = Math.max(width - 240, 360);
    ctx.fillStyle = "#000000";
    ctx.font = "bold 13px monospace";
    ctx.textAlign = "right";
    ctx.fillText(`Observed: ${(msr + vsr * 0.1).toFixed(1)} mm`, width - 26, hudY + 23);

    ctx.restore();
  }, [objectThickness, zeroError, msr, vsr, totalObserved]);

  useEffect(() => {
    drawCaliper();
    const handleResize = () => drawCaliper();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawCaliper]);

  // DRAG INTERACTION HANDLERS (Direct Mouse & Touch)
  const getCanvasX = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>): number => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e && e.touches.length > 0 ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    return clientX - rect.left;
  };

  const updatePositionFromX = (canvasX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const width = container.clientWidth || 760;
    const originX = Math.max(90, Math.min(130, width * 0.15));
    const pxPerMm = Math.max(4.8, Math.min(6.8, (width - originX - 85) / 72));

    const newThickness = (canvasX - originX) / pxPerMm - zeroError;
    const clamped = Math.max(0.0, Math.min(45.0, newThickness));
    setObjectThickness(parseFloat(clamped.toFixed(1)));
  };

  const handlePointerDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    const canvasX = getCanvasX(e);
    dragStartXRef.current = canvasX;
    initialThicknessRef.current = objectThickness;
    updatePositionFromX(canvasX);
  };

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const clientX =
        "touches" in e && (e as TouchEvent).touches.length > 0
          ? (e as TouchEvent).touches[0].clientX
          : (e as MouseEvent).clientX;
      const canvasX = clientX - rect.left;
      updatePositionFromX(canvasX);
    };

    const handlePointerUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsDragging(false);
      }
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchmove", handlePointerMove, { passive: false });
    window.addEventListener("touchend", handlePointerUp);

    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
    };
  }, [zeroError]);

  return (
    <div
      ref={containerRef}
      className="w-full bg-white border-2 border-black rounded-xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col gap-4"
    >
      {/* Header & Controls bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-2 border-zinc-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-300 font-bold">
              Interactive Caliper Simulation
            </span>
            <span className="text-[11px] font-mono text-zinc-500 font-bold">
              Least Count = 0.1 mm
            </span>
          </div>
          <h3 className="font-mono font-bold text-base text-zinc-900 mt-1">
            Mechanical Vernier Caliper (10 VSD = 9 MSD)
          </h3>
        </div>

        {/* Quick test diameter presets */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono text-zinc-500 font-bold mr-1">Test Diameter:</span>
          {[0.0, 8.4, 15.7, 24.6, 32.3, 41.0].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setObjectThickness(val)}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded border transition-all ${
                Math.abs(objectThickness - val) < 0.05
                  ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-300"
              }`}
            >
              {val === 0 ? "0.0 mm" : `${val.toFixed(1)} mm`}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Canvas Stage with Direct Dragging */}
      <div className="w-full flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-mono px-1">
          <span className="text-zinc-600 font-bold flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Click and drag anywhere on the jaw or ruler to open/close:
          </span>
          <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200">
            {isDragging ? "Dragging Caliper..." : `Thickness: ${objectThickness.toFixed(1)} mm (${(objectThickness / 10).toFixed(2)} cm)`}
          </span>
        </div>

        <div
          className={`w-full h-[350px] relative bg-white border-2 border-black rounded-lg overflow-hidden shadow-inner select-none ${
            isDragging ? "cursor-grabbing" : "cursor-ew-resize"
          }`}
          onMouseDown={handlePointerDown}
          onTouchStart={handlePointerDown}
        >
          <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
      </div>

      {/* Fine-tune Object Width Slider & Zero Error Calibration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-50 border border-zinc-200 rounded-lg p-3 sm:p-4">
        {/* Fine-tune Slider */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="font-bold text-zinc-700">Fine-Tune Specimen Thickness (L):</span>
            <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
              {objectThickness.toFixed(1)} mm ({((objectThickness) / 10).toFixed(2)} cm)
            </span>
          </div>
          <input
            type="range"
            min="0.0"
            max="45.0"
            step="0.1"
            value={objectThickness}
            onChange={(e) => setObjectThickness(parseFloat(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-zinc-400">
            <span>0.0 mm (Closed)</span>
            <span>22.5 mm</span>
            <span>45.0 mm</span>
          </div>
        </div>

        {/* Zero Error Toggle */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="font-bold text-zinc-700">Zero Error Correction (e):</span>
            <span
              className={`font-bold px-2 py-0.5 rounded border text-xs ${
                zeroError === 0
                  ? "bg-zinc-100 text-zinc-700 border-zinc-300"
                  : zeroError > 0
                  ? "bg-amber-50 text-amber-800 border-amber-300"
                  : "bg-blue-50 text-blue-800 border-blue-300"
              }`}
            >
              {zeroError === 0
                ? "None (0.0 mm)"
                : zeroError > 0
                ? `+${zeroError.toFixed(1)} mm (Positive)`
                : `${zeroError.toFixed(1)} mm (Negative)`}
            </span>
          </div>
          <div className="flex gap-2">
            {[
              { label: "Zero = 0.0 mm", val: 0 },
              { label: "+0.2 mm (Positive)", val: 0.2 },
              { label: "-0.2 mm (Negative)", val: -0.2 },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setZeroError(opt.val)}
                className={`flex-1 py-1.5 text-xs font-mono font-bold rounded border transition-colors ${
                  zeroError === opt.val
                    ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                    : "bg-white hover:bg-zinc-100 text-zinc-700 border-zinc-300"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-[10px] font-mono text-zinc-500">
            Formula: True Diameter = Observed Reading − (± Zero Error)
          </span>
        </div>
      </div>

      {/* Physics Breakdown & Error Analysis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Card 1: Least Count derivation */}
        <div className="bg-white border-2 border-zinc-900 rounded-lg p-3">
          <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block mb-1">
            Least Count Formula
          </span>
          <p className="font-mono text-xs text-zinc-800">
            <span className="font-bold">LC = 1 MSD − 1 VSD</span>
            <br />
            10 VSD = 9 MSD = 9.0 mm
            <br />
            1 VSD = 0.9 mm
            <br />
            <span className="text-emerald-700 font-bold">LC = 1.0 − 0.9 = 0.1 mm</span>
          </p>
        </div>

        {/* Card 2: Live Total Formula */}
        <div className="bg-white border-2 border-zinc-900 rounded-lg p-3">
          <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block mb-1">
            Observed Value Computation
          </span>
          <p className="font-mono text-xs text-zinc-800">
            Observed = MSR + (VSR × LC)
            <br />
            = {msr} + ({vsr} × 0.1)
            <br />
            = <span className="font-bold text-zinc-900">{(msr + vsr * 0.1).toFixed(1)} mm</span>
            <br />
            <span className="font-bold text-indigo-700">Corrected = {calculatedReading.toFixed(1)} mm</span>
          </p>
        </div>

        {/* Card 3: Error Bounds */}
        <div className="bg-white border-2 border-zinc-900 rounded-lg p-3">
          <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block mb-1">
            Measurement Uncertainty
          </span>
          <p className="font-mono text-xs text-zinc-800">
            Absolute Uncertainty: <span className="font-bold">±0.05 mm</span>
            <br />
            Fractional Error: <span className="font-bold">{(0.05 / Math.max(0.1, objectThickness)).toFixed(4)}</span>
            <br />
            Percentage Uncertainty:
            <br />
            <span className="font-bold text-rose-600 font-mono">
              ±{percentageError.toFixed(2)}%
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
