"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import GroundSimulationCanvas from "./GroundSimulationCanvas";
import GroundControlsCard from "./GroundControlsCard";
import ParametersBar from "@/app/simulations/projectile/components/ParametersBar";
import VelocityLegend from "@/app/simulations/projectile/components/VelocityLegend";

/**
 * Route-Specific Client Component: Coordinates Ground Projectile simulation
 */
export default function GroundSimulationContainer() {
  const [velocity, setVelocity] = useState<number>(40);
  const [angleDeg, setAngleDeg] = useState<number>(45);
  const [gravity, setGravity] = useState<number>(9.8);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [simTime, setSimTime] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);

  const angleRad = (angleDeg * Math.PI) / 180;
  const ux = velocity * Math.cos(angleRad);
  const uy0 = velocity * Math.sin(angleRad);
  const totalFlightTime = (2 * uy0) / gravity;
  const maxHeight = (uy0 * uy0) / (2 * gravity);
  const totalRange = (velocity * velocity * Math.sin(2 * angleRad)) / gravity;

  const t = Math.min(simTime, totalFlightTime);
  const currentX = ux * t;
  const currentY = Math.max(0, uy0 * t - 0.5 * gravity * t * t);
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

  return (
    <div className="flex-1 relative bg-white overflow-hidden">
      <GroundSimulationCanvas
        velocity={velocity}
        angleDeg={angleDeg}
        gravity={gravity}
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
        />
        <VelocityLegend />
      </div>

      <div className="absolute top-5 left-5 z-10 pointer-events-auto">
        <GroundControlsCard
          velocity={velocity}
          setVelocity={handleVelocityChange}
          angleDeg={angleDeg}
          setAngleDeg={handleAngleChange}
          gravity={gravity}
          setGravity={handleGravityChange}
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

