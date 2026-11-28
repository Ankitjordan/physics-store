"use client";

import React, { useEffect, useRef } from "react";
import rough from "roughjs";

interface BuildingSimulationCanvasProps {
  velocity: number;
  angleDeg: number;
  gravity: number;
  heightH: number;
  currentX: number;
  currentY: number;
  currentVx: number;
  currentVy: number;
  totalFlightTime: number;
  totalRange: number;
  maxHeight: number;
  ux: number;
  uy0: number;
}

/**
 * Route-Specific Component: Canvas rendering for Building Projectile
 */
export default function BuildingSimulationCanvas({
  angleDeg,
  gravity,
  heightH,
  currentX,
  currentY,
  currentVx,
  currentVy,
  totalFlightTime,
  totalRange,
  maxHeight,
  ux,
  uy0,
}: BuildingSimulationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const width = container.clientWidth;
    const height = container.clientHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Pure White Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // 2. Coordinate System: Ground Surface lifted up
    const groundMarginBottom = Math.max(140, height * 0.22);
    const originY = height - groundMarginBottom;
    const buildingWidth = 75;
    const buildingLeft = 110;
    const originX = buildingLeft + buildingWidth; // launch point is rooftop edge

    // 3. Dynamic Auto-Fitting
    const marginRight = 120;
    const availWidth = width - originX - marginRight;
    const availHeight = originY - 140;

    const scaleX = availWidth / Math.max(totalRange * 1.08, 10);
    const scaleY = availHeight / Math.max(maxHeight * 1.25, 5);
    const scale = Math.min(scaleX, scaleY);

    const rc = rough.canvas(canvas);

    // 4. Ground Surface (Double black line with foundation marks)
    const groundStart = 40;
    const groundEnd = width - 40;

    rc.line(groundStart, originY, groundEnd, originY, {
      stroke: "#18181b",
      strokeWidth: 3.2,
      roughness: 1.2,
      seed: 111,
    });
    rc.line(groundStart, originY + 5, groundEnd, originY + 5, {
      stroke: "#71717a",
      strokeWidth: 2,
      roughness: 1.0,
      seed: 112,
    });

    for (let x = groundStart + 15; x < groundEnd; x += 30) {
      rc.line(x, originY + 6, x - 15, originY + 24, {
        stroke: "rgba(39, 39, 42, 0.4)",
        strokeWidth: 1.6,
        roughness: 1.1,
        seed: x,
      });
    }

    // 5. Hand-Drawn Building / Tower of Height h
    const buildingHeightPx = heightH * scale;
    const roofY = originY - buildingHeightPx;

    // Building body
    rc.rectangle(buildingLeft, roofY, buildingWidth, buildingHeightPx, {
      stroke: "#18181b",
      strokeWidth: 3,
      fill: "rgba(244, 244, 245, 0.7)",
      fillStyle: "solid",
      roughness: 1.2,
      seed: 501,
    });

    // Building windows / architectural hatch lines
    const windowRows = Math.max(2, Math.floor(buildingHeightPx / 28));
    for (let r = 1; r < windowRows; r++) {
      const wy = roofY + (r * buildingHeightPx) / windowRows;
      rc.line(buildingLeft + 15, wy, buildingLeft + 30, wy, { stroke: "#18181b", strokeWidth: 2 });
      rc.line(buildingLeft + 45, wy, buildingLeft + 60, wy, { stroke: "#18181b", strokeWidth: 2 });
    }

    // Dimension marker for Building Height (h) on the left side
    const hDimX = buildingLeft - 22;
    rc.line(hDimX, roofY, hDimX, originY, { stroke: "#18181b", strokeWidth: 1.8 });
    rc.line(hDimX - 5, roofY, hDimX + 5, roofY, { stroke: "#18181b", strokeWidth: 1.8 });
    rc.line(hDimX - 5, originY, hDimX + 5, originY, { stroke: "#18181b", strokeWidth: 1.8 });

    ctx.save();
    ctx.font = "bold 13px monospace";
    ctx.fillStyle = "#18181b";
    ctx.textAlign = "right";
    ctx.fillText(`h = ${heightH}m`, hDimX - 8, roofY + buildingHeightPx / 2 + 5);
    ctx.restore();

    // Rooftop Launch Guide
    const angleRad = (angleDeg * Math.PI) / 180;
    const nozzleLen = 42;
    const nozzleX = originX + nozzleLen * Math.cos(angleRad);
    const nozzleY = roofY - nozzleLen * Math.sin(angleRad);

    rc.line(originX, roofY, nozzleX, nozzleY, {
      stroke: "#18181b",
      strokeWidth: 2.8,
      roughness: 1.2,
      seed: 202,
    });

    // Angle Arc with θ notation
    ctx.save();
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 1.8;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(originX, roofY, 28, -angleRad, 0, angleRad < 0);
    ctx.stroke();
    ctx.restore();

    ctx.font = "bold 14px monospace";
    ctx.fillStyle = "#18181b";
    ctx.fillText(
      `θ = ${angleDeg}°`,
      originX + 34,
      roofY - Math.sin(angleRad / 2) * 32 - 4
    );

    // 6. Gravity Indicator
    const gravIndicatorX = originX + 160;
    const gravIndicatorY = 80;
    const arrowLen = 42;

    rc.line(gravIndicatorX, gravIndicatorY, gravIndicatorX, gravIndicatorY + arrowLen, {
      stroke: "#18181b",
      strokeWidth: 3,
      roughness: 1.2,
      seed: 301,
    });
    rc.line(gravIndicatorX, gravIndicatorY + arrowLen, gravIndicatorX - 9, gravIndicatorY + arrowLen - 12, {
      stroke: "#18181b",
      strokeWidth: 3,
      roughness: 1,
    });
    rc.line(gravIndicatorX, gravIndicatorY + arrowLen, gravIndicatorX + 9, gravIndicatorY + arrowLen - 12, {
      stroke: "#18181b",
      strokeWidth: 3,
      roughness: 1,
    });

    ctx.font = "bold 18px monospace";
    ctx.fillStyle = "#18181b";
    ctx.fillText(`g = ${gravity.toFixed(2)} m/s²`, gravIndicatorX + 22, gravIndicatorY + 26);

    // 7. Parabolic Trajectory Arc from (0, h) to (R, 0)
    const arcPoints: [number, number][] = [];
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const stepT = (i / steps) * totalFlightTime;
      const px = originX + ux * stepT * scale;
      const py = roofY - (uy0 * stepT - 0.5 * gravity * stepT * stepT) * scale;
      arcPoints.push([px, py]);
    }

    if (arcPoints.length > 1) {
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "#71717a";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(arcPoints[0][0], arcPoints[0][1]);
      for (let i = 1; i < arcPoints.length; i++) {
        ctx.lineTo(arcPoints[i][0], arcPoints[i][1]);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Apex Indicator
    if (uy0 > 0) {
      const apexT = uy0 / gravity;
      const apexCanvasX = originX + ux * apexT * scale;
      const apexCanvasY = originY - maxHeight * scale;

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "#a1a1aa";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(apexCanvasX, apexCanvasY);
      ctx.lineTo(apexCanvasX, originY);
      ctx.stroke();
      ctx.restore();

      rc.line(apexCanvasX - 8, apexCanvasY, apexCanvasX + 8, apexCanvasY, {
        stroke: "#18181b",
        strokeWidth: 2,
      });
      rc.line(apexCanvasX, apexCanvasY - 8, apexCanvasX, apexCanvasY + 8, {
        stroke: "#18181b",
        strokeWidth: 2,
      });

      ctx.font = "bold 14px monospace";
      ctx.fillStyle = "#18181b";
      ctx.fillText(`H_max = ${maxHeight.toFixed(1)}m`, apexCanvasX + 10, apexCanvasY + 16);
    }

    // 8. Current Ball Position & Motion
    const ballCanvasX = originX + currentX * scale;
    const ballCanvasY = originY - currentY * scale;

    const drawVectorArrow = (
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
      label: string,
      color: string,
      labelOffset: { x: number; y: number }
    ) => {
      const headLen = 14;
      const dx = toX - fromX;
      const dy = toY - fromY;
      const angle = Math.atan2(dy, dx);
      const len = Math.hypot(dx, dy);

      if (len < 4) return;

      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3.2;

      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(
        toX - headLen * Math.cos(angle - Math.PI / 6),
        toY - headLen * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        toX - headLen * Math.cos(angle + Math.PI / 6),
        toY - headLen * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      ctx.font = "bold 14px monospace";
      const textMetrics = ctx.measureText(label);
      const bgW = textMetrics.width + 10;
      const bgH = 20;
      const bgX = toX + labelOffset.x - 5;
      const bgY = toY + labelOffset.y - 15;

      ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
      ctx.fillRect(bgX, bgY, bgW, bgH);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(bgX, bgY, bgW, bgH);

      ctx.fillStyle = color;
      ctx.fillText(label, toX + labelOffset.x, toY + labelOffset.y);
      ctx.restore();
    };

    const vecScale = 2.6;
    const vxLen = currentVx * vecScale;
    const vyLen = -currentVy * vecScale;

    drawVectorArrow(
      ballCanvasX,
      ballCanvasY,
      ballCanvasX + vxLen,
      ballCanvasY,
      `ux = ${currentVx.toFixed(1)} m/s`,
      "#18181b",
      { x: 12, y: 5 }
    );

    drawVectorArrow(
      ballCanvasX,
      ballCanvasY,
      ballCanvasX,
      ballCanvasY + vyLen,
      `uy = ${currentVy.toFixed(1)} m/s`,
      "#18181b",
      { x: 12, y: currentVy >= 0 ? -12 : 20 }
    );

    drawVectorArrow(
      ballCanvasX,
      ballCanvasY,
      ballCanvasX + vxLen,
      ballCanvasY + vyLen,
      `v = ${Math.hypot(currentVx, currentVy).toFixed(1)} m/s`,
      "#2563eb",
      { x: 12, y: -10 }
    );

    // 9. Normal Circle Ball
    const ballRadius = 24;

    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(ballCanvasX, ballCanvasY, ballRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 3.6;
    ctx.stroke();

    ctx.strokeStyle = "rgba(24, 24, 27, 0.4)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(ballCanvasX, ballCanvasY - 4, ballRadius * 0.4, 0.2 * Math.PI, 0.8 * Math.PI, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ballCanvasX, ballCanvasY + 4, ballRadius * 0.4, 1.2 * Math.PI, 1.8 * Math.PI, false);
    ctx.stroke();
    ctx.restore();

    // 10. Range Measurement on Ground
    if (totalRange > 0) {
      const rangeEndX = originX + totalRange * scale;

      rc.line(rangeEndX, originY - 12, rangeEndX, originY + 12, {
        stroke: "#18181b",
        strokeWidth: 3,
        roughness: 1,
      });

      const dimY = originY + 45;
      rc.line(originX, dimY, rangeEndX, dimY, {
        stroke: "#18181b",
        strokeWidth: 2,
        roughness: 0.8,
      });

      rc.line(originX, dimY - 6, originX + 8, dimY, { stroke: "#18181b", strokeWidth: 2 });
      rc.line(originX, dimY + 6, originX + 8, dimY, { stroke: "#18181b", strokeWidth: 2 });
      rc.line(rangeEndX, dimY - 6, rangeEndX - 8, dimY, { stroke: "#18181b", strokeWidth: 2 });
      rc.line(rangeEndX, dimY + 6, rangeEndX - 8, dimY, { stroke: "#18181b", strokeWidth: 2 });

      ctx.font = "bold 15px monospace";
      ctx.fillStyle = "#18181b";
      ctx.textAlign = "center";
      ctx.fillText(`Range (R) = ${totalRange.toFixed(1)} m`, (originX + rangeEndX) / 2, dimY - 8);
      ctx.textAlign = "left";
    }

    ctx.restore();
  }, [
    angleDeg,
    gravity,
    heightH,
    currentX,
    currentY,
    currentVx,
    currentVy,
    totalFlightTime,
    totalRange,
    maxHeight,
    ux,
    uy0,
  ]);

  return (
    <div className="w-full h-full relative" ref={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

