"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import BuildingSimulationCanvas from "./BuildingSimulationCanvas";
import BuildingControlsCard from "./BuildingControlsCard";
import ParametersBar from "@/app/simulations/projectile/components/ParametersBar";
import VelocityLegend from "@/app/simulations/projectile/components/VelocityLegend";

/**
 * Route-Specific Client Component: Coordinates Building Projectile simulation
 */
export default function BuildingSimulationContainer() {
  const [velocity, setVelocity] = useState<number>(30);
  const [angleDeg, setAngleDeg] = useState<number>(45);
  const [gravity, setGravity] = useState<number>(9.8);
  const [heightH, setHeightH] = useState<number>(35); // Initial building height 35m
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [simTime, setSimTime] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);

  // Kinematics from initial height h
  const angleRad = (angleDeg * Math.PI) / 180;
  const ux = velocity * Math.cos(angleRad);
  const uy0 = velocity * Math.sin(angleRad);

  // Total flight time: h + uy0*T - 0.5*g*T^2 = 0
  const discriminant = uy0 * uy0 + 2 * gravity * heightH;
  const totalFlightTime = (uy0 + Math.sqrt(Math.max(0, discriminant))) / gravity;

  // Max height above ground
  const maxHeight = uy0 > 0 ? heightH + (uy0 * uy0) / (2 * gravity) : heightH;
  const totalRange = ux * totalFlightTime;

  // Current state at simTime
  const t = Math.min(simTime, totalFlightTime);
  const currentX = ux * t;
  const currentY = Math.max(0, heightH + uy0 * t - 0.5 * gravity * t * t);
  const currentVx = ux;
  const currentVy = uy0 - gravity * t;

  const tick = useCallback(
    (timestamp: number) => {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
      }
      const dt = (timestamp - lastTimestampRef.current) / 1000;
      lastTimestampRef.current = timestamp;

      setSimTime((prevTime) => {
        const nextTime = prevTime + dt * 1.0;
        if (nextTime >= totalFlightTime) {
          setIsPlaying(false);
          return totalFlightTime;
        }
        return nextTime;
      });
    },
    [totalFlightTime]
  );

  useEffect(() => {
    if (isPlaying) {
      lastTimestampRef.current = null;
      const loop = (timestamp: number) => {
        tick(timestamp);
        animFrameRef.current = requestAnimationFrame(loop);
      };
      animFrameRef.current = requestAnimationFrame(loop);
    } else {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    }
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPlaying, tick]);

  const handleLaunch = () => {
    setSimTime(0);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleTogglePlay = () => {
    setIsPlaying((p) => !p);
  };

  const handleVelocityChange = (v: number) => {
    setVelocity(v);
    setSimTime(0);
  };

  const handleAngleChange = (a: number) => {
    setAngleDeg(a);
    setSimTime(0);
  };

  const handleGravityChange = (g: number) => {
    setGravity(g);
    setSimTime(0);
  };

  const handleHeightChange = (h: number) => {
    setHeightH(h);
    setSimTime(0);
  };

  return (
    <div className="flex-1 relative bg-white overflow-hidden">
      <BuildingSimulationCanvas
        velocity={velocity}
        angleDeg={angleDeg}
        gravity={gravity}
        heightH={heightH}
        currentX={currentX}
        currentY={currentY}
        currentVx={currentVx}
        currentVy={currentVy}
        totalFlightTime={totalFlightTime}
        totalRange={totalRange}
        maxHeight={maxHeight}
        ux={ux}
        uy0={uy0}
      />

      <div className="absolute top-5 right-5 flex flex-col items-end gap-2.5 z-10 pointer-events-auto">
        <ParametersBar
          currentTime={t}
          totalFlightTime={totalFlightTime}
          maxHeight={maxHeight}
          totalRange={totalRange}
          buildingHeight={heightH}
        />
        <VelocityLegend />
      </div>

      <div className="absolute top-5 left-5 z-10 pointer-events-auto">
        <BuildingControlsCard
          velocity={velocity}
          setVelocity={handleVelocityChange}
          angleDeg={angleDeg}
          setAngleDeg={handleAngleChange}
          gravity={gravity}
          setGravity={handleGravityChange}
          heightH={heightH}
          setHeightH={handleHeightChange}
          isPlaying={isPlaying}
          canPausePlay={simTime > 0 && simTime < totalFlightTime}
          onLaunch={handleLaunch}
          onTogglePlay={handleTogglePlay}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}

