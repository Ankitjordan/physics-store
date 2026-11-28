"use client";

import { gsap } from "gsap";
import React, { useEffect, useRef } from "react";

interface PhysicsDoodlesBackgroundProps {
  className?: string;
}

export const PhysicsDoodlesBackground: React.FC<PhysicsDoodlesBackgroundProps> = ({
  className = "absolute inset-0 w-full h-full pointer-events-auto z-0",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isDestroyed = false;

    const stage = {
      width: 0,
      height: 0,
    };

    // User Interactive & Autonomous Projectile System
    type Projectile = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      trail: Array<{ x: number; y: number }>;
      bounces: number;
      life: number;
      maxLife: number;
      radius: number;
      isUser?: boolean;
    };

    const projectiles: Projectile[] = [];

    // Background streaming doodle sprites (Right to Left in dedicated non-colliding lanes)
    type StreamingSprite = {
      img: HTMLImageElement;
      rect: [number, number, number, number];
      x: number;
      y: number;
      laneIndex: number;
      speedX: number;
      size: number;
      angle: number;
      opacity: number;
    };

    const streamSprites: StreamingSprite[] = [];

    // Load sprite sheets
    const img1 = new Image();
    const img2 = new Image();
    let loadedCount = 0;

    let spriteIdx = 0;
    const getRandomDoodle = (): { img: HTMLImageElement; rect: [number, number, number, number] } => {
      spriteIdx++;
      const useSheet2 = spriteIdx % 2 === 1 && img2.complete && img2.naturalWidth > 0;
      const targetImg = useSheet2 ? img2 : img1;
      const w = targetImg.naturalWidth || 1024;
      const h = targetImg.naturalHeight || 1024;
      const rw = w / 3;
      const rh = h / 3;

      const idx = Math.floor(Math.random() * 9);
      const col = idx % 3;
      const row = Math.floor(idx / 3);

      return {
        img: targetImg,
        rect: [col * rw, row * rh, rw, rh],
      };
    };

    const setupStream = () => {
      streamSprites.length = 0;
      if (!stage.width || !stage.height) return;

      const w = stage.width;
      const h = stage.height;

      // 3 horizontal lanes for background stream
      const lanes = [h * 0.12, h * 0.44, h * 0.76];
      const spacing = (w + 400) / 2;

      lanes.forEach((laneY, laneIdx) => {
        for (let i = 0; i < 2; i++) {
          const sprite = getRandomDoodle();
          const size = 180 + Math.random() * 25;
          const startX = i * spacing + laneIdx * (spacing * 0.4) + (Math.random() - 0.5) * 60;

          streamSprites.push({
            img: sprite.img,
            rect: sprite.rect,
            x: startX,
            y: laneY + (Math.random() - 0.5) * 20,
            laneIndex: laneIdx,
            speedX: -0.65 - Math.random() * 0.25,
            size,
            angle: (Math.random() - 0.5) * 0.1,
            opacity: 0.16 + Math.random() * 0.05,
          });
        }
      });
    };

    const resize = () => {
      if (!canvas || isDestroyed) return;
      const dpr = window.devicePixelRatio || 1;
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      canvas.width = stage.width * dpr;
      canvas.height = stage.height * dpr;

      if (loadedCount >= 1) {
        setupStream();
      }
    };

    const onImageLoaded = () => {
      loadedCount++;
      if (loadedCount === 1) {
        resize();
        gsap.ticker.add(render);
      } else if (loadedCount === 2) {
        setupStream();
      }
    };

    img1.onload = onImageLoaded;
    img2.onload = onImageLoaded;
    img1.src = "/images/physics-doodles.jpg";
    img2.src = "/images/physics-doodles-2.jpg";

    // Launch a projectile
    const launchProjectile = (x: number, y: number, vx: number, vy: number, isUser = false) => {
      if (projectiles.length > 12) projectiles.shift();
      projectiles.push({
        x,
        y,
        vx,
        vy,
        trail: [],
        bounces: 0,
        life: 0,
        maxLife: isUser ? 320 : 260,
        radius: isUser ? 6 : 5,
        isUser,
      });
    };

    // Auto-launch a gentle test projectile from bottom right every ~4 seconds
    let lastAutoLaunch = 0;

    // Click anywhere on canvas to launch an interactive projectile!
    const handleClick = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Launch from bottom-left towards click, or from click point
      const originX = Math.max(40, clickX - 220);
      const originY = Math.min(stage.height - 30, clickY + 120);

      const dx = clickX - originX;
      const dy = clickY - originY;
      const distance = Math.hypot(dx, dy);
      const speed = Math.min(18, Math.max(9, distance * 0.065));

      const angle = Math.atan2(dy, dx);
      // Give initial upward impulse
      const vx = Math.cos(angle) * speed;
      const vy = Math.min(-6, Math.sin(angle) * speed - 3);

      launchProjectile(originX, originY, vx, vy, true);
    };

    canvas.addEventListener("click", handleClick);
    window.addEventListener("resize", resize);

    // Living Physics Vignette Variables
    let time = 0;

    const render = () => {
      if (!canvas || isDestroyed) return;
      const dpr = window.devicePixelRatio || 1;
      time += 0.016;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      const w = stage.width;
      const h = stage.height;
      const groundY = h - 18;

      // 1. Auto-launch background test projectile
      if (time - lastAutoLaunch > 4.2) {
        lastAutoLaunch = time;
        const startX = w * 0.85;
        const startY = h * 0.72;
        const launchAngle = 135 + Math.random() * 20; // fire leftwards
        const rad = (launchAngle * Math.PI) / 180;
        const speed = 11 + Math.random() * 3;
        launchProjectile(startX, startY, Math.cos(rad) * speed, Math.sin(rad) * speed, false);
      }

      // 2. Draw Mathematical Coordinate Grid & Blueprint Guides
      ctx.strokeStyle = "rgba(0, 0, 0, 0.04)";
      ctx.lineWidth = 1;
      // Axes marks
      for (let x = 60; x < w; x += 120) {
        ctx.beginPath();
        ctx.moveTo(x, groundY - 4);
        ctx.lineTo(x, groundY + 4);
        ctx.stroke();
      }

      // 3. Render Moving Right-to-Left Physics Doodles (Light Watermark Shade)
      ctx.globalCompositeOperation = "multiply";

      for (const item of streamSprites) {
        item.x += item.speedX;

        // Wrap around left to right with wide spacing
        if (item.x < -item.size - 60) {
          let maxRightInLane = w;
          for (const other of streamSprites) {
            if (other.laneIndex === item.laneIndex && other !== item) {
              if (other.x > maxRightInLane) maxRightInLane = other.x;
            }
          }
          item.x = Math.max(w + 60, maxRightInLane + (w * 0.45) + Math.random() * 80);

          const fresh = getRandomDoodle();
          item.img = fresh.img;
          item.rect = fresh.rect;
          item.size = 175 + Math.random() * 30;
          item.angle = (Math.random() - 0.5) * 0.1;
          item.opacity = 0.16 + Math.random() * 0.05;
        }

        ctx.save();
        ctx.translate(item.x + item.size * 0.5, item.y + item.size * 0.5);
        ctx.rotate(item.angle);
        ctx.globalAlpha = item.opacity;

        ctx.drawImage(
          item.img,
          item.rect[0],
          item.rect[1],
          item.rect[2],
          item.rect[3],
          -item.size * 0.5,
          -item.size * 0.5,
          item.size,
          item.size
        );

        ctx.restore();
      }

      ctx.globalCompositeOperation = "source-over";

      // 4. LIVING PHYSICS VIGNETTE 1: Real Harmonic Pendulum (Top-Left)
      {
        const penOriginX = w * 0.07;
        const penOriginY = h * 0.12;
        const penLen = 85;
        // Harmonic motion: θ(t) = θ₀ * cos(ωt)
        const penTheta = 0.55 * Math.cos(2.2 * time);
        const bobX = penOriginX + Math.sin(penTheta) * penLen;
        const bobY = penOriginY + Math.cos(penTheta) * penLen;

        // Ceiling pivot
        ctx.strokeStyle = "rgba(0,0,0,0.22)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(penOriginX - 25, penOriginY);
        ctx.lineTo(penOriginX + 25, penOriginY);
        ctx.stroke();

        // String
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(penOriginX, penOriginY);
        ctx.lineTo(bobX, bobY);
        ctx.stroke();

        // Bob
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.beginPath();
        ctx.arc(bobX, bobY, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Dashed trajectory arc
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(penOriginX, penOriginY, penLen, Math.PI * 0.5 - 0.55, Math.PI * 0.5 + 0.55);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label
        ctx.font = "italic 10px monospace";
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.fillText("T = 2π√(L/g)", penOriginX - 28, penOriginY + 22);
      }

      // 5. LIVING PHYSICS VIGNETTE 2: Bohr Model Atom with Orbiting Electrons (Top-Right)
      {
        const atomX = w * 0.88;
        const atomY = h * 0.15;

        // Nucleus
        ctx.strokeStyle = "rgba(0,0,0,0.25)";
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.beginPath();
        ctx.arc(atomX, atomY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // 3 Elliptical electron orbits
        ctx.setLineDash([3, 5]);
        for (let o = 0; o < 3; o++) {
          const orbitAngle = (o * Math.PI) / 3;
          ctx.save();
          ctx.translate(atomX, atomY);
          ctx.rotate(orbitAngle);
          ctx.beginPath();
          ctx.ellipse(0, 0, 48, 18, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Moving electron on orbit
          const eAngle = time * (2.8 + o * 0.6) + o * 2;
          const ex = Math.cos(eAngle) * 48;
          const ey = Math.sin(eAngle) * 18;
          ctx.fillStyle = "rgba(0,0,0,0.4)";
          ctx.beginPath();
          ctx.arc(ex, ey, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.setLineDash([]);

        ctx.font = "italic 10px monospace";
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.fillText("E = -13.6/n² eV", atomX - 35, atomY + 58);
      }

      // 6. LIVING PHYSICS VIGNETTE 3: Animated Stickman Pulling a Crate with Force Vector (Bottom-Left)
      {
        const cartStartX = w * 0.05 + ((time * 30) % (w * 0.45));
        const cartY = groundY - 26;

        // Crate
        ctx.strokeStyle = "rgba(0,0,0,0.25)";
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.fillRect(cartStartX, cartY, 26, 26);
        ctx.strokeRect(cartStartX, cartY, 26, 26);
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.font = "9px monospace";
        ctx.fillText("m", cartStartX + 9, cartY + 16);

        // Stickman pulling rope
        const manX = cartStartX + 46;
        const manY = groundY - 32;

        // Head
        ctx.beginPath();
        ctx.arc(manX, manY, 6, 0, Math.PI * 2);
        ctx.stroke();
        // Body
        ctx.beginPath();
        ctx.moveTo(manX, manY + 6);
        ctx.lineTo(manX, manY + 20);
        ctx.stroke();
        // Walking Legs
        const legSwing = Math.sin(time * 6) * 6;
        ctx.beginPath();
        ctx.moveTo(manX, manY + 20);
        ctx.lineTo(manX - 5 + legSwing, groundY);
        ctx.moveTo(manX, manY + 20);
        ctx.lineTo(manX + 5 - legSwing, groundY);
        ctx.stroke();
        // Arms holding rope
        ctx.beginPath();
        ctx.moveTo(manX, manY + 10);
        ctx.lineTo(cartStartX + 26, cartY + 10);
        ctx.stroke();

        // Tension vector arrow
        ctx.strokeStyle = "rgba(37, 99, 235, 0.4)"; // soft blue vector
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cartStartX + 26, cartY + 10);
        ctx.lineTo(cartStartX + 52, cartY + 10);
        ctx.stroke();
        ctx.fillStyle = "rgba(37, 99, 235, 0.4)";
        ctx.fillText("F", cartStartX + 36, cartY + 6);
      }

      // 7. Update & Draw All Flying Physics Projectiles with Real Vector Decomposition
      const gravity = 0.32;
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.life++;

        // Add to trailing trajectory path
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 35) p.trail.shift();

        // Physics integration (Euler)
        p.x += p.vx;
        p.y += p.vy;
        p.vy += gravity;

        // Ground bounce collision
        if (p.y >= groundY - p.radius) {
          p.y = groundY - p.radius;
          p.vy = -p.vy * 0.62; // damping bounce
          p.vx *= 0.88;
          p.bounces++;

          // Landing chalk dust poof
          ctx.strokeStyle = "rgba(0,0,0,0.2)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, groundY, 7 + p.bounces * 3, Math.PI, 0);
          ctx.stroke();
        }

        // Draw projectile trajectory path (dashed)
        ctx.strokeStyle = p.isUser ? "rgba(0, 0, 0, 0.35)" : "rgba(0, 0, 0, 0.18)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let t = 0; t < p.trail.length; t++) {
          const pt = p.trail[t];
          if (t === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw Projectile Ball
        ctx.fillStyle = p.isUser ? "#ef4444" : "#18181b";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Live Vector Arrows on Ball (Horizontal vx in Blue, Vertical vy in Green)
        if (p.bounces < 3) {
          const vScale = 2.4;

          // Horizontal Vector vx (Blue)
          ctx.strokeStyle = "rgba(37, 99, 235, 0.65)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * vScale, p.y);
          ctx.stroke();

          // Vertical Vector vy (Emerald)
          ctx.strokeStyle = "rgba(5, 150, 105, 0.65)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + p.vy * vScale);
          ctx.stroke();

          // Small vector tag
          ctx.font = "bold 9px monospace";
          ctx.fillStyle = "rgba(0,0,0,0.55)";
          ctx.fillText(`(${Math.round(p.vx)}, ${Math.round(-p.vy)})`, p.x + 8, p.y - 8);
        }

        // Remove old or settled projectiles
        if (p.life > p.maxLife || (p.bounces > 4 && Math.abs(p.vx) < 0.1)) {
          projectiles.splice(i, 1);
        }
      }

      ctx.restore();
    };

    return () => {
      isDestroyed = true;
      canvas.removeEventListener("click", handleClick);
      window.removeEventListener("resize", resize);
      gsap.ticker.remove(render);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} />;
};
