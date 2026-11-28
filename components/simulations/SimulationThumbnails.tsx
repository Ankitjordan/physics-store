import React from "react";

export function SimulationThumbnail({ id }: { id: string }) {
  switch (id) {
    case "projectile":
    case "ground":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Ground */}
          <line x1="15" y1="72" x2="185" y2="72" stroke="#18181b" strokeWidth="2.5" />
          <line x1="30" y1="74" x2="20" y2="84" stroke="#a1a1aa" strokeWidth="1.2" />
          <line x1="70" y1="74" x2="60" y2="84" stroke="#a1a1aa" strokeWidth="1.2" />
          <line x1="110" y1="74" x2="100" y2="84" stroke="#a1a1aa" strokeWidth="1.2" />
          <line x1="150" y1="74" x2="140" y2="84" stroke="#a1a1aa" strokeWidth="1.2" />
          {/* Parabola */}
          <path d="M 35 72 Q 100 8 165 72" stroke="#71717a" strokeWidth="2" strokeDasharray="4 4" />
          {/* Ball at peak */}
          <circle cx="100" cy="24" r="10" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
          {/* Vector ux */}
          <line x1="100" y1="24" x2="135" y2="24" stroke="#2563eb" strokeWidth="2.2" />
          <polygon points="135,21 142,24 135,27" fill="#2563eb" />
          <text x="122" y="18" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#2563eb">ux</text>
        </svg>
      );

    case "building":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Ground */}
          <line x1="15" y1="76" x2="185" y2="76" stroke="#18181b" strokeWidth="2.5" />
          {/* Building */}
          <rect x="25" y="28" width="40" height="48" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <line x1="33" y1="36" x2="43" y2="36" stroke="#a1a1aa" strokeWidth="1.5" />
          <line x1="47" y1="36" x2="57" y2="36" stroke="#a1a1aa" strokeWidth="1.5" />
          <line x1="33" y1="48" x2="43" y2="48" stroke="#a1a1aa" strokeWidth="1.5" />
          <line x1="47" y1="48" x2="57" y2="48" stroke="#a1a1aa" strokeWidth="1.5" />
          {/* Rooftop Parabola diving down */}
          <path d="M 65 28 Q 115 28 160 76" stroke="#71717a" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="65" cy="28" r="7" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <line x1="65" y1="28" x2="95" y2="28" stroke="#2563eb" strokeWidth="2" />
          <polygon points="95,25 101,28 95,31" fill="#2563eb" />
          <text x="75" y="22" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#2563eb">u</text>
        </svg>
      );

    case "incline":
    case "laws-of-motion":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Ground */}
          <line x1="20" y1="74" x2="180" y2="74" stroke="#18181b" strokeWidth="2" />
          {/* Wedge (Incline at ~30 deg) */}
          <path d="M 30 74 L 160 74 L 160 22 Z" fill="#fafafa" stroke="#18181b" strokeWidth="2.5" />
          {/* Angle arc */}
          <path d="M 50 74 A 20 20 0 0 0 46 66" stroke="#18181b" strokeWidth="1.5" />
          <text x="56" y="71" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#18181b">θ</text>
          {/* Block on incline */}
          <g transform="translate(95, 48) rotate(-22)">
            <rect x="-16" y="-22" width="32" height="22" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
            <text x="-8" y="-7" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#18181b">m</text>
            {/* Normal Force N */}
            <line x1="0" y1="-11" x2="0" y2="-36" stroke="#2563eb" strokeWidth="2" />
            <polygon points="-3,-36 0,-42 3,-36" fill="#2563eb" />
            <text x="4" y="-32" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#2563eb">N</text>
            {/* Friction Force f */}
            <line x1="0" y1="0" x2="22" y2="0" stroke="#d97706" strokeWidth="1.8" />
            <polygon points="22,-2.5 27,0 22,2.5" fill="#d97706" />
            <text x="14" y="9" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#d97706">f</text>
          </g>
          {/* Gravity mg */}
          <line x1="95" y1="48" x2="95" y2="72" stroke="#059669" strokeWidth="2" />
          <polygon points="92,72 95,78 98,72" fill="#059669" />
          <text x="100" y="66" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#059669">mg</text>
        </svg>
      );

    case "shm":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Left Wall */}
          <line x1="25" y1="18" x2="25" y2="72" stroke="#18181b" strokeWidth="3" />
          <line x1="25" y1="28" x2="16" y2="36" stroke="#a1a1aa" strokeWidth="1.2" />
          <line x1="25" y1="46" x2="16" y2="54" stroke="#a1a1aa" strokeWidth="1.2" />
          <line x1="25" y1="64" x2="16" y2="72" stroke="#a1a1aa" strokeWidth="1.2" />
          {/* Floor */}
          <line x1="25" y1="72" x2="185" y2="72" stroke="#18181b" strokeWidth="2" />
          {/* Equilibrium line */}
          <line x1="110" y1="18" x2="110" y2="72" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="96" y="83" fontFamily="monospace" fontSize="8" fill="#71717a">x = 0</text>
          {/* Spring */}
          <path
            d="M 25 45 L 35 45 L 40 33 L 48 57 L 56 33 L 64 57 L 72 33 L 80 57 L 88 33 L 96 57 L 104 33 L 112 57 L 120 45 L 126 45"
            stroke="#18181b"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Mass Block */}
          <rect x="126" y="24" width="38" height="48" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
          <text x="136" y="52" fontFamily="monospace" fontSize="10" fontWeight="bold" fill="#18181b">m</text>
          {/* Velocity arrow */}
          <line x1="145" y1="16" x2="172" y2="16" stroke="#059669" strokeWidth="2" />
          <polygon points="172,13 178,16 172,19" fill="#059669" />
          <text x="154" y="11" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#059669">v</text>
        </svg>
      );

    case "pendulum":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Ceiling */}
          <line x1="60" y1="12" x2="140" y2="12" stroke="#18181b" strokeWidth="3" />
          <circle cx="100" cy="12" r="3" fill="#18181b" />
          {/* Equilibrium line */}
          <line x1="100" y1="12" x2="100" y2="78" stroke="#d4d4d8" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Swing arc */}
          <path d="M 68 64 A 65 65 0 0 0 132 64" stroke="#e4e4e7" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Angle arc */}
          <path d="M 100 32 A 20 20 0 0 1 108 30" stroke="#2563eb" strokeWidth="1.5" />
          <text x="108" y="26" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#2563eb">θ</text>
          {/* String */}
          <line x1="100" y1="12" x2="132" y2="64" stroke="#18181b" strokeWidth="2.2" />
          {/* Bob */}
          <circle cx="132" cy="64" r="10" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
          {/* Tangent velocity */}
          <line x1="132" y1="64" x2="152" y2="52" stroke="#059669" strokeWidth="2" />
          <polygon points="152,49 157,50 154,55" fill="#059669" />
        </svg>
      );

    case "collisions":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Air Track */}
          <line x1="15" y1="62" x2="185" y2="62" stroke="#18181b" strokeWidth="2.5" />
          <line x1="15" y1="36" x2="15" y2="62" stroke="#18181b" strokeWidth="3" />
          <line x1="185" y1="36" x2="185" y2="62" stroke="#18181b" strokeWidth="3" />
          {/* Ball 1 */}
          <circle cx="65" cy="44" r="18" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
          <text x="56" y="48" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#2563eb">m₁</text>
          {/* u1 vector */}
          <line x1="65" y1="18" x2="92" y2="18" stroke="#2563eb" strokeWidth="2" />
          <polygon points="92,15 98,18 92,21" fill="#2563eb" />
          <text x="74" y="13" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#2563eb">u₁ →</text>
          {/* Ball 2 */}
          <circle cx="135" cy="48" r="14" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
          <text x="127" y="52" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#dc2626">m₂</text>
          {/* u2 vector */}
          <line x1="135" y1="24" x2="112" y2="24" stroke="#dc2626" strokeWidth="2" />
          <polygon points="112,21 106,24 112,27" fill="#dc2626" />
          <text x="114" y="19" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#dc2626">← u₂</text>
        </svg>
      );

    case "workEnergy":
    case "work-energy":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Track */}
          <line x1="20" y1="65" x2="180" y2="65" stroke="#18181b" strokeWidth="2.5" />
          <line x1="30" y1="65" x2="30" y2="72" stroke="#71717a" strokeWidth="1.5" />
          <line x1="75" y1="65" x2="75" y2="72" stroke="#71717a" strokeWidth="1.5" />
          <line x1="120" y1="65" x2="120" y2="72" stroke="#71717a" strokeWidth="1.5" />
          <line x1="165" y1="65" x2="165" y2="72" stroke="#71717a" strokeWidth="1.5" />
          {/* Block */}
          <rect x="75" y="33" width="38" height="32" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
          <text x="88" y="53" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#18181b">m</text>
          {/* Applied Force F */}
          <line x1="113" y1="49" x2="145" y2="49" stroke="#2563eb" strokeWidth="2.5" />
          <polygon points="145,46 152,49 145,52" fill="#2563eb" />
          <text x="124" y="42" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#2563eb">F</text>
          {/* Friction force */}
          <line x1="75" y1="65" x2="52" y2="65" stroke="#dc2626" strokeWidth="2" />
          <polygon points="52,62 46,65 52,68" fill="#dc2626" />
          <text x="52" y="77" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#dc2626">f_k</text>
          {/* Displacement vector s */}
          <line x1="30" y1="20" x2="95" y2="20" stroke="#059669" strokeWidth="1.8" strokeDasharray="3 3" />
          <polygon points="95,17 101,20 95,23" fill="#059669" />
          <text x="56" y="14" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#059669">s (Δx)</text>
        </svg>
      );

    case "gravitation":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Central Planet */}
          <circle cx="100" cy="45" r="22" fill="#fafafa" stroke="#18181b" strokeWidth="2.5" />
          <path d="M 90 35 A 10 10 0 0 1 110 38" stroke="#71717a" strokeWidth="1.5" />
          <path d="M 86 52 A 12 12 0 0 1 106 56" stroke="#71717a" strokeWidth="1.5" />
          {/* Orbit Ellipse */}
          <ellipse cx="100" cy="45" rx="72" ry="32" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="4 4" fill="none" />
          {/* Satellite at right vertex */}
          <g transform="translate(172, 45)">
            <rect x="-4" y="-4" width="8" height="8" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
            <line x1="-10" y1="0" x2="-4" y2="0" stroke="#3b82f6" strokeWidth="2.5" />
            <line x1="4" y1="0" x2="10" y2="0" stroke="#3b82f6" strokeWidth="2.5" />
            {/* Gravity vector F_g */}
            <line x1="0" y1="0" x2="-22" y2="0" stroke="#dc2626" strokeWidth="2" />
            <polygon points="-22,-2.5 -27,0 -22,2.5" fill="#dc2626" />
            {/* Velocity vector v */}
            <line x1="0" y1="0" x2="0" y2="-18" stroke="#059669" strokeWidth="2" />
            <polygon points="-2.5,-18 0,-23 2.5,-18" fill="#059669" />
          </g>
          <text x="82" y="48" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#18181b">PLANET</text>
        </svg>
      );

    case "fluid":
    case "fluid-mechanics":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Venturi Tube Boundary */}
          <path
            d="M 15 28 L 70 28 L 95 40 L 125 40 L 150 28 L 185 28"
            stroke="#18181b"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M 15 68 L 70 68 L 95 56 L 125 56 L 150 68 L 185 68"
            stroke="#18181b"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Fluid fill tint */}
          <path
            d="M 15 28 L 70 28 L 95 40 L 125 40 L 150 28 L 185 28 L 185 68 L 150 68 L 125 56 L 95 56 L 70 68 L 15 68 Z"
            fill="rgba(59, 130, 246, 0.08)"
          />
          {/* Manometer Tube 1 */}
          <line x1="45" y1="28" x2="45" y2="10" stroke="#18181b" strokeWidth="2" />
          <line x1="57" y1="28" x2="57" y2="10" stroke="#18181b" strokeWidth="2" />
          <rect x="46" y="15" width="10" height="13" fill="#3b82f6" />
          <text x="35" y="8" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="#18181b">P₁</text>
          {/* Manometer Tube 2 (Throat - lower liquid) */}
          <line x1="105" y1="40" x2="105" y2="10" stroke="#18181b" strokeWidth="2" />
          <line x1="117" y1="40" x2="117" y2="10" stroke="#18181b" strokeWidth="2" />
          <rect x="106" y="27" width="10" height="13" fill="#3b82f6" />
          <text x="106" y="8" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="#18181b">P₂</text>
          {/* Streamlines */}
          <path d="M 20 48 Q 110 48 180 48" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );

    case "gas":
    case "kinetic-theory":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Container Box */}
          <path d="M 145 18 L 30 18 L 30 76 L 145 76" stroke="#18181b" strokeWidth="2.5" fill="none" />
          {/* Piston */}
          <rect x="145" y="14" width="8" height="66" fill="#e4e4e7" stroke="#18181b" strokeWidth="2" />
          <rect x="153" y="43" width="22" height="8" fill="#18181b" />
          {/* Molecules bouncing */}
          <circle cx="55" cy="35" r="3.5" fill="#ef4444" stroke="#18181b" strokeWidth="1" />
          <line x1="55" y1="35" x2="68" y2="43" stroke="#ef4444" strokeWidth="1.2" />
          <circle cx="85" cy="58" r="3.5" fill="#3b82f6" stroke="#18181b" strokeWidth="1" />
          <line x1="85" y1="58" x2="72" y2="66" stroke="#3b82f6" strokeWidth="1.2" />
          <circle cx="110" cy="32" r="3.5" fill="#f59e0b" stroke="#18181b" strokeWidth="1" />
          <line x1="110" y1="32" x2="120" y2="24" stroke="#f59e0b" strokeWidth="1.2" />
          <circle cx="65" cy="62" r="3.5" fill="#ef4444" stroke="#18181b" strokeWidth="1" />
          <circle cx="120" cy="60" r="3.5" fill="#3b82f6" stroke="#18181b" strokeWidth="1" />
          <circle cx="45" cy="50" r="3.5" fill="#f59e0b" stroke="#18181b" strokeWidth="1" />
          <text x="68" y="86" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#18181b">PV = Nk_BT</text>
        </svg>
      );

    case "thermal":
    case "thermal-physics":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Left fixed wall */}
          <line x1="30" y1="20" x2="30" y2="70" stroke="#18181b" strokeWidth="3" />
          {/* Metal rod */}
          <rect x="30" y="38" width="110" height="18" fill="#d97706" stroke="#18181b" strokeWidth="2" />
          {/* Expansion line */}
          <line x1="140" y1="28" x2="140" y2="66" stroke="#71717a" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Micrometer gauge */}
          <circle cx="162" cy="47" r="15" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <line x1="162" y1="47" x2="171" y2="40" stroke="#dc2626" strokeWidth="1.5" />
          <text x="150" y="73" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="#dc2626">+ΔL</text>
          {/* Flame */}
          <path d="M 75 72 Q 82 58 85 54 Q 88 58 95 72 Z" fill="#ef4444" />
          <path d="M 80 72 Q 85 64 85 60 Q 85 64 90 72 Z" fill="#fbbf24" />
          <text x="70" y="84" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#ef4444">HEAT (Q)</text>
        </svg>
      );

    case "waves":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* End Clamps */}
          <rect x="20" y="24" width="6" height="46" fill="#18181b" />
          <rect x="174" y="24" width="6" height="46" fill="#18181b" />
          {/* Equilibrium line */}
          <line x1="26" y1="47" x2="174" y2="47" stroke="#d4d4d8" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Sinusoidal Wave */}
          <path
            d="M 26 47 Q 45 18 64 47 T 102 47 T 140 47 T 174 47"
            stroke="#18181b"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Particle bead */}
          <circle cx="64" cy="47" r="4.5" fill="#2563eb" stroke="#18181b" strokeWidth="1.5" />
          <circle cx="102" cy="47" r="4.5" fill="#ef4444" stroke="#18181b" strokeWidth="1.5" />
          {/* Particle velocity arrow */}
          <line x1="102" y1="47" x2="102" y2="28" stroke="#ef4444" strokeWidth="1.8" />
          <polygon points="99.5,28 102,23 104.5,28" fill="#ef4444" />
          {/* Wavelength bracket */}
          <path d="M 64 72 L 64 77 L 140 77 L 140 72" stroke="#2563eb" strokeWidth="1.5" fill="none" />
          <text x="96" y="86" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#2563eb">λ (v=fλ)</text>
        </svg>
      );

    case "thermodynamics":
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cylinder Box */}
          <rect x="18" y="24" width="82" height="48" fill="#fafafa" stroke="#18181b" strokeWidth="2" />
          {/* Piston */}
          <rect x="74" y="20" width="10" height="56" fill="#e4e4e7" stroke="#18181b" strokeWidth="2" />
          <rect x="84" y="44" width="24" height="8" fill="#18181b" />
          {/* Gas particles */}
          <circle cx="32" cy="40" r="3.5" fill="#ef4444" />
          <circle cx="48" cy="56" r="3.5" fill="#3b82f6" />
          <circle cx="62" cy="38" r="3.5" fill="#10b981" />
          {/* Mini P-V Graph */}
          <line x1="126" y1="20" x2="126" y2="76" stroke="#18181b" strokeWidth="1.5" />
          <line x1="126" y1="76" x2="186" y2="76" stroke="#18181b" strokeWidth="1.5" />
          <path d="M 136 32 Q 152 56 180 68" stroke="#7c3aed" strokeWidth="2" fill="none" />
          <polygon points="136,32 180,68 180,76 136,76" fill="rgba(124, 58, 237, 0.25)" />
          <text x="120" y="18" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#18181b">P</text>
          <text x="182" y="86" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#18181b">V</text>
          <text x="148" y="60" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="#7c3aed">W</text>
        </svg>
      );

    default:
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="45" r="25" fill="#fafafa" stroke="#18181b" strokeWidth="2" />
          <text x="82" y="49" fontFamily="monospace" fontSize="9" fontWeight="bold" fill="#18181b">SIM LAB</text>
        </svg>
      );
  }
}

