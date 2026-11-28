export interface SubtopicTeaching {
  conceptIntro: string;
  physicalMechanism: string;
  stepByStepDerivation: {
    title: string;
    steps: string[];
    result: string;
  };
  variableBreakdown: { symbol: string; meaning: string }[];
  examTrapOrInsight: string;
  realWorldApplication: string;
}

export const CHAPTER_PEDAGOGY: Record<string, Record<number, SubtopicTeaching>> = {
  "motion-in-a-straight-line": {
    1: {
      conceptIntro:
        "Rectilinear kinematics is the description of motion along a straight 1D axis without considering the forces causing it. Position requires specifying an origin, coordinate axes, and positive/negative directional sense.",
      physicalMechanism:
        "Path length (distance) is the scalar sum of all path increments traveled and is always strictly non-negative. Displacement is the vector change in position from start to end (Δx = x₂ − x₁). Consequently, displacement can be zero or negative even when distance traveled is large.",
      stepByStepDerivation: {
        title: "Displacement vs Path Length Inequality",
        steps: [
          "1. Path length s = ∫ |v(t)| dt (integrating scalar speed).",
          "2. Displacement Δx = ∫ v(t) dt (integrating signed velocity).",
          "3. By the triangle inequality for integrals: |∫ v(t) dt| ≤ ∫ |v(t)| dt.",
        ],
        result: "|Displacement| ≤ Total Path Length (Distance)",
      },
      variableBreakdown: [
        { symbol: "x₁", meaning: "Initial position coordinate at time t₁ (m)" },
        { symbol: "x₂", meaning: "Final position coordinate at time t₂ (m)" },
        { symbol: "Δx", meaning: "Displacement vector (magnitude and sign)" },
        { symbol: "s", meaning: "Scalar distance traversed along path" },
      ],
      examTrapOrInsight:
        "Displacement depends only on the endpoints, never on the route chosen. If an athlete runs one complete 400m circular lap, their displacement is exactly 0 meters, while their distance is 400 meters.",
      realWorldApplication:
        "Odometer vs GPS navigation: A car odometer counts scalar revolutions (distance traveled), whereas missile guidance systems compute vector displacements relative to target coordinates.",
    },
    2: {
      conceptIntro:
        "Average velocity measures the rate of net displacement over a finite time interval, while instantaneous velocity is the derivative of position at an infinitesimal instant.",
      physicalMechanism:
        "Average velocity v_avg = Δx / Δt is the secant slope on a position-time graph. Taking the limit as time interval Δt approaches zero transforms the secant into the tangent line dx/dt. Instantaneous speed is always equal to the magnitude of instantaneous velocity, but average speed is rarely equal to average velocity.",
      stepByStepDerivation: {
        title: "Calculus Limit to Instantaneous Velocity",
        steps: [
          "1. Let average rate be v_avg = [x(t + Δt) − x(t)] / Δt.",
          "2. As Δt → 0, the secant line rotates to coincide with the curve tangent.",
          "3. Instantaneous velocity v(t) = lim_{Δt→0} Δx/Δt = dx/dt.",
        ],
        result: "v = dx / dt = Slope of x–t Tangent",
      },
      variableBreakdown: [
        { symbol: "v_avg", meaning: "Average velocity vector (Δx / Δt)" },
        { symbol: "v(t)", meaning: "Instantaneous velocity at time t (dx/dt)" },
        { symbol: "dx/dt", meaning: "First time derivative of position coordinate" },
      ],
      examTrapOrInsight:
        "A particle can have zero instantaneous velocity and non-zero acceleration simultaneously. For instance, at the highest point of a vertically projected ball, velocity is zero while downward gravitational acceleration g remains constant.",
      realWorldApplication:
        "Highway speed cameras calculate average speed over toll segments, while radar guns capture instantaneous Doppler velocity in fractions of a second.",
    },
    3: {
      conceptIntro:
        "Acceleration is the rate of change of velocity with respect to time. Being a vector quantity, acceleration occurs whenever speed changes, direction changes, or both change simultaneously.",
      physicalMechanism:
        "Uniform acceleration implies velocity changes by equal increments in equal intervals of time. In differential calculus, acceleration is the second time derivative of position: a = dv/dt = d²x/dt² = v(dv/dx).",
      stepByStepDerivation: {
        title: "Deriving Kinematic Equations via Calculus Integration",
        steps: [
          "1. From definition a = dv/dt, integrate: ∫[u to v] dv = ∫[0 to t] a dt ⟹ v = u + at.",
          "2. Substitute v = dx/dt: ∫[0 to s] dx = ∫[0 to t] (u + at) dt ⟹ s = ut + ½at².",
          "3. Use a = v(dv/dx): ∫[u to v] v dv = ∫[0 to s] a dx ⟹ ½(v² − u²) = as ⟹ v² = u² + 2as.",
        ],
        result: "v = u + at  |  s = ut + ½at²  |  v² = u² + 2as",
      },
      variableBreakdown: [
        { symbol: "u", meaning: "Initial velocity at t = 0 (m/s)" },
        { symbol: "v", meaning: "Final velocity at elapsed time t (m/s)" },
        { symbol: "a", meaning: "Constant rectilinear acceleration (m/s²)" },
        { symbol: "s", meaning: "Net displacement over duration t (m)" },
      ],
      examTrapOrInsight:
        "The standard formula s = ut + ½at² gives net displacement, NOT total distance traveled. If a body reverses direction (velocity sign change), you must calculate each unidirectional segment separately to find distance.",
      realWorldApplication:
        "Aircraft takeoff runways and emergency runway arrestor beds are dimensioned directly using v² = u² + 2as to ensure safe stop margins under maximum payload.",
    },
    4: {
      conceptIntro:
        "Relative velocity in one dimension expresses how the motion of one body appears when viewed from the frame of reference attached to another moving body.",
      physicalMechanism:
        "If body A has position x_A and body B has position x_B in a common ground frame, the position of B relative to A is x_{B/A} = x_B − x_A. Differentiating with respect to time yields the Galilean velocity addition rule in one dimension.",
      stepByStepDerivation: {
        title: "Galilean Relative Motion Equation",
        steps: [
          "1. Define relative displacement: x_{BA} = x_B − x_A.",
          "2. Differentiate with respect to time t: d/dt(x_{BA}) = d/dt(x_B) − d/dt(x_A).",
          "3. When moving in opposite directions, the relative speed is the sum of magnitudes: |v_rel| = |v_A| + |v_B|.",
        ],
        result: "v_{BA} = v_B − v_A   and   v_{AB} = v_A − v_B = −v_{BA}",
      },
      variableBreakdown: [
        { symbol: "v_{BA}", meaning: "Velocity of object B as observed from frame of object A" },
        { symbol: "v_A", meaning: "Velocity of object A relative to ground frame" },
        { symbol: "v_B", meaning: "Velocity of object B relative to ground frame" },
      ],
      examTrapOrInsight:
        "Two trains moving towards each other at 50 km/h appear to approach at 100 km/h. Two trains moving in the same direction at 50 km/h appear mutually stationary (0 km/h relative speed).",
      realWorldApplication:
        "Automated adaptive cruise control systems measure Doppler radar shifts to determine relative velocity between vehicles and regulate deceleration buffers.",
    },
  },

  "laws-of-motion": {
    1: {
      conceptIntro:
        "Newton's First Law (Law of Inertia) defines inertial reference frames: a body continues in its state of rest or uniform rectilinear motion unless compelled by a net external force.",
      physicalMechanism:
        "Inertia is the inherent resistance of matter to changes in velocity, quantified by inertial mass. In the absence of net external forces (ΣF = 0), acceleration is identically zero. Forces do not cause motion; forces cause changes in motion (acceleration).",
      stepByStepDerivation: {
        title: "Equilibrium Condition of a Particle",
        steps: [
          "1. Net external force vector ΣF_ext = F₁ + F₂ + ... + F_n.",
          "2. When ΣF_ext = 0, acceleration a = d²r/dt² = 0.",
          "3. Resolving along Cartesian axes: ΣF_x = 0, ΣF_y = 0, and ΣF_z = 0.",
        ],
        result: "Σ F = 0 ⟹ v = Constant (Translational Equilibrium)",
      },
      variableBreakdown: [
        { symbol: "m", meaning: "Inertial mass (measure of translational inertia)" },
        { symbol: "ΣF", meaning: "Vector sum of all external applied forces" },
        { symbol: "a", meaning: "Acceleration produced in inertial reference frame" },
      ],
      examTrapOrInsight:
        "Centrifugal force does NOT exist in an inertial reference frame. It is a pseudo-force introduced only in non-inertial (accelerating/rotating) reference frames to apply Newton's laws.",
      realWorldApplication:
        "Automotive seatbelts and pre-tensioners counteract passenger inertia when high deceleration occurs during sudden braking.",
    },
    2: {
      conceptIntro:
        "Newton's Second Law establishes the fundamental causal equation of classical dynamics: the rate of change of linear momentum is directly proportional to the applied net external force.",
      physicalMechanism:
        "Linear momentum p = m·v represents the quantity of motion. A force acting over time imparts impulse J = ∫F dt = Δp. For constant mass systems, F = d(mv)/dt = m(dv/dt) = m·a.",
      stepByStepDerivation: {
        title: "Derivation from Momentum Principle to F = ma",
        steps: [
          "1. Definition of momentum: p = m · v.",
          "2. Newton's 2nd Law statement: F_net = dp / dt = d(m v) / dt.",
          "3. Applying product rule: F_net = m (dv/dt) + v (dm/dt).",
          "4. For closed systems where mass is invariant (dm/dt = 0): F_net = m · a.",
        ],
        result: "F_net = m · a   |   Impulse J = ∫ F dt = Δp",
      },
      variableBreakdown: [
        { symbol: "p", meaning: "Linear momentum vector (kg·m/s)" },
        { symbol: "J", meaning: "Impulse vector (N·s or kg·m/s)" },
        { symbol: "F_net", meaning: "Resultant unbalance force acting on body" },
        { symbol: "a", meaning: "Acceleration directed parallel to net force" },
      ],
      examTrapOrInsight:
        "When mass varies with time (like a launching rocket expelling fuel exhaust), F ≠ ma! Instead, the thrust equation F_thrust = v_rel · (dm/dt) must be applied.",
      realWorldApplication:
        "Crumple zones in automobiles increase the collision duration Δt, thereby dramatically reducing the peak impact force F = Δp / Δt experienced by passengers.",
    },
    3: {
      conceptIntro:
        "Newton's Third Law states that whenever one body exerts a force on a second body, the second body simultaneously exerts an equal and opposite force on the first.",
      physicalMechanism:
        "Forces in the universe always occur in matched interaction pairs. Action and reaction never cancel each other because they act on entirely distinct bodies. A free-body diagram (FBD) isolates a single body and displays only the forces acting ON that body.",
      stepByStepDerivation: {
        title: "Action-Reaction & Momentum Conservation",
        steps: [
          "1. For two isolated interacting bodies 1 and 2: F₁₂ = −F₂₁.",
          "2. Multiply by collision time Δt: F₁₂ Δt = −F₂₁ Δt.",
          "3. By Impulse-Momentum theorem: Δp₁ = −Δp₂ ⟹ Δp₁ + Δp₂ = 0.",
        ],
        result: "F₁₂ = −F₂₁ ⟹ Total Momentum P_sys = Constant",
      },
      variableBreakdown: [
        { symbol: "F₁₂", meaning: "Force exerted on body 1 by body 2" },
        { symbol: "F₂₁", meaning: "Force exerted on body 2 by body 1" },
        { symbol: "P_sys", meaning: "Total linear momentum of closed multi-body system" },
      ],
      examTrapOrInsight:
        "A book resting on a table experiences downward weight mg (gravitational pull of Earth) and upward normal force N from the table. Although N = mg in magnitude, they are NOT an action-reaction pair! The reaction to mg is the upward gravitational pull the book exerts on Earth.",
      realWorldApplication:
        "Rocket propulsion works in the vacuum of space purely through Newton's third law: high-velocity exhaust gas ejected backwards exerts a forward reaction thrust on the engine nozzle.",
    },
    4: {
      conceptIntro:
        "Friction is the tangential contact force opposing relative impending or actual sliding motion between two solid surfaces in physical contact.",
      physicalMechanism:
        "Microscopically, surfaces touch at microscopic asperities (cold welding). Static friction f_s is a self-adjusting force that exactly matches applied tangential force up to a threshold f_s(max) = μ_s·N. Once sliding initiates, kinetic friction f_k = μ_k·N is generally lower and independent of sliding speed.",
      stepByStepDerivation: {
        title: "Angle of Repose on an Inclined Plane",
        steps: [
          "1. Block of mass m on incline angle θ: Normal force N = mg cos θ.",
          "2. Downward downhill driving force F_down = mg sin θ.",
          "3. At the impending motion limit: mg sin θ_repose = μ_s N = μ_s mg cos θ_repose.",
          "4. Divide both sides: sin θ_repose / cos θ_repose = μ_s.",
        ],
        result: "tan(θ_repose) = μ_s   |   f_s(max) = μ_s N   |   f_k = μ_k N",
      },
      variableBreakdown: [
        { symbol: "μ_s", meaning: "Coefficient of static friction (dimensionless)" },
        { symbol: "μ_k", meaning: "Coefficient of kinetic friction (typically μ_k < μ_s)" },
        { symbol: "N", meaning: "Normal contact force perpendicular to interface (N)" },
        { symbol: "θ_repose", meaning: "Maximum slope angle before sliding commences" },
      ],
      examTrapOrInsight:
        "Static friction does not equal μ_s·N at all times! μ_s·N is only the maximum breaking limit (limiting friction). If you push a 50 kg wardrobe with 10 N and it does not move, static friction is exactly 10 N, not μ_s·N.",
      realWorldApplication:
        "Anti-lock Braking Systems (ABS) pulse brakes rapidly to keep vehicle tires in the static friction regime (μ_s), preventing lockup skidding into the lower kinetic friction regime (μ_k).",
    },
  },

  "work-energy-and-power": {
    1: {
      conceptIntro:
        "Work in physics is the scalar dot product of force and displacement. Energy is the capacity of a system to perform mechanical work.",
      physicalMechanism:
        "Work is done only by the component of force acting parallel to displacement: W = F · d = |F| |d| cos θ. If force and displacement are perpendicular (θ = 90°, cos θ = 0), mechanical work is strictly zero, regardless of force magnitude.",
      stepByStepDerivation: {
        title: "Work Done by a Variable Force in 1D",
        steps: [
          "1. For an infinitesimal displacement dx, work done is dW = F(x) dx.",
          "2. Integrating between initial coordinate x_i and final coordinate x_f:",
          "3. W = ∫[x_i to x_f] F(x) dx = Area under the F–x curve.",
        ],
        result: "W = ∫ F(x) dx = F · d cos θ",
      },
      variableBreakdown: [
        { symbol: "W", meaning: "Mechanical work done (Joules, 1 J = 1 N·m)" },
        { symbol: "F", meaning: "Applied force vector" },
        { symbol: "d", meaning: "Displacement vector of point of application" },
        { symbol: "θ", meaning: "Angle between force and displacement vectors" },
      ],
      examTrapOrInsight:
        "Centripetal force on an object in uniform circular motion performs ZERO work because the radial force is always perpendicular to the instantaneous tangential velocity vector (cos 90° = 0).",
      realWorldApplication:
        "Satellite orbital maintenance: A satellite in a circular orbit expends zero fuel for propulsion because Earth's gravitational pull does zero net work along the circular trajectory.",
    },
    2: {
      conceptIntro:
        "The Work-Energy Theorem states that the net work done by all external forces (conservative, non-conservative, and constraint) acting on a particle equals the change in its kinetic energy.",
      physicalMechanism:
        "Kinetic energy K = ½mv² represents the stored mechanical energy due to translational motion. Positive net work accelerates the particle and increases kinetic energy; negative work decelerates it and reduces kinetic energy.",
      stepByStepDerivation: {
        title: "Derivation of the Work-Energy Theorem via Calculus",
        steps: [
          "1. From Newton's 2nd Law: F_net = m · a = m (v dv/dx).",
          "2. Work done: W_net = ∫ F_net dx = ∫[u to v] m v dv.",
          "3. Evaluating the integral: W_net = m [v²/2][u to v] = ½mv² − ½mu².",
        ],
        result: "W_net = ΔK = ½ m v² − ½ m u²",
      },
      variableBreakdown: [
        { symbol: "K_i", meaning: "Initial kinetic energy ½ m u² (J)" },
        { symbol: "K_f", meaning: "Final kinetic energy ½ m v² (J)" },
        { symbol: "W_net", meaning: "Algebraic sum of work done by all acting forces" },
      ],
      examTrapOrInsight:
        "The Work-Energy Theorem applies to ALL types of forces, including friction, magnetic fields, and drag forces, not just conservative ones. Always compute W_net as W_conservative + W_nonconservative.",
      realWorldApplication:
        "Regenerative braking in electric vehicles (EVs) uses electromagnetic drag to do negative work on the wheels, transforming vehicle kinetic energy ΔK back into chemical energy in the battery pack.",
    },
    3: {
      conceptIntro:
        "Conservative forces are forces whose work done around any closed loop is zero, allowing the definition of a scalar potential energy function U(r).",
      physicalMechanism:
        "A force is conservative if the work done moving a particle between two points is completely independent of the path taken. Examples include gravity (F_g = −mg) and ideal spring forces (F_s = −kx). Non-conservative forces like friction dissipate mechanical energy into thermal energy.",
      stepByStepDerivation: {
        title: "Potential Energy & Mechanical Energy Conservation",
        steps: [
          "1. Definition of potential energy: dU = −F_c · dr ⟹ F_c = −dU/dr.",
          "2. For a stretched spring (F = −kx): U_s = −∫[0 to x] (−kx) dx = ½ k x².",
          "3. In the absence of non-conservative forces: ΔK + ΔU = 0 ⟹ K + U = Constant.",
        ],
        result: "E_total = K + U = Constant   |   U_spring = ½ k x²   |   U_grav = m g h",
      },
      variableBreakdown: [
        { symbol: "U", meaning: "Potential energy function (J)" },
        { symbol: "k", meaning: "Spring stiffness constant (N/m)" },
        { symbol: "x", meaning: "Deformation extension or compression from natural length" },
        { symbol: "E_total", meaning: "Total mechanical energy of the conservative system" },
      ],
      examTrapOrInsight:
        "The negative sign in F = −dU/dr is crucial! It means conservative forces always push systems towards lower potential energy (down the potential gradient), towards stable equilibrium.",
      realWorldApplication:
        "Roller coasters operate primarily as energy exchange systems: electrical lifts provide initial gravitational potential energy mgh at the lift peak, which exchanges into kinetic energy ½mv² through loops and dives.",
    },
    4: {
      conceptIntro:
        "Power is the rate at which work is performed or energy is transferred. In mechanical systems, instantaneous power is the dot product of force and instantaneous velocity.",
      physicalMechanism:
        "Average power is work divided by elapsed time: P_avg = ΔW / Δt. In the limit as Δt approaches zero, instantaneous power P = dW/dt = F · (dr/dt) = F · v. The SI unit of power is the Watt (1 W = 1 J/s), commonly measured in horsepower (1 hp ≈ 746 W).",
      stepByStepDerivation: {
        title: "Mechanical Power Formulation",
        steps: [
          "1. Differential work done: dW = F · dr.",
          "2. Differentiate with respect to time t: P = dW / dt = F · (dr / dt).",
          "3. Since dr/dt = v: P = F · v = |F| |v| cos θ.",
        ],
        result: "P = dW / dt = F · v   |   1 hp = 746 Watts",
      },
      variableBreakdown: [
        { symbol: "P", meaning: "Instantaneous mechanical power (Watts, W)" },
        { symbol: "F", meaning: "Applied force vector (N)" },
        { symbol: "v", meaning: "Instantaneous velocity vector (m/s)" },
      ],
      examTrapOrInsight:
        "An engine outputting constant power P does NOT produce constant acceleration! Since P = F·v = m·a·v = Constant, acceleration a = P / (m·v) must decrease as vehicle speed v increases.",
      realWorldApplication:
        "Automotive transmissions use gear ratios to trade torque (force) for rotational speed, maintaining the engine near its peak power band regardless of vehicle road speed.",
    },
  },

  "gravitation": {
    1: {
      conceptIntro:
        "Kepler's laws of planetary motion describe empirical orbital kinematics: 1. Elliptical orbits with Sun at one focus; 2. Equal areas swept in equal times (areal velocity conservation); 3. Harmonic law T² ∝ a³.",
      physicalMechanism:
        "Kepler's second law is a direct consequence of angular momentum conservation under a central force field (torque τ = r × F_g = 0). Kepler's third law arises from equating the gravitational pull to the required centripetal acceleration.",
      stepByStepDerivation: {
        title: "Derivation of Kepler's 3rd Law for Circular Orbit",
        steps: [
          "1. Centripetal force balance: G M m / r² = m (v_orb)² / r.",
          "2. Orbital speed v_orb = 2πr / T. Substitute: G M / r = (4π² r²) / T².",
          "3. Rearrange for time period T: T² = (4π² / G M) · r³.",
        ],
        result: "T² = [4π² / (G M)] · r³ ⟹ T² ∝ r³",
      },
      variableBreakdown: [
        { symbol: "T", meaning: "Orbital period (seconds)" },
        { symbol: "r", meaning: "Semi-major axis or orbital radius (m)" },
        { symbol: "M", meaning: "Mass of the central gravitational body (kg)" },
        { symbol: "G", meaning: "Newtonian gravitational constant (6.674×10⁻¹¹ N·m²/kg²)" },
      ],
      examTrapOrInsight:
        "Planets move fastest at perihelion (closest point to Sun) and slowest at aphelion (farthest point). The areal velocity dA/dt = L / (2m) is strictly constant throughout the entire orbit.",
      realWorldApplication:
        "Geostationary satellites are placed at the exact orbital radius r ≈ 42,164 km where Kepler's 3rd law dictates an orbital period T = 24 hours, making the satellite appear stationary above Earth's equator.",
    },
    2: {
      conceptIntro:
        "Newton's Law of Universal Gravitation states that every point mass attracts every other point mass with a force proportional to the product of their masses and inversely proportional to the square of their separation.",
      physicalMechanism:
        "Gravitation is an inverse-square central attractive force. On Earth's surface (radius R_E), the gravitational field acceleration is g = G M_E / R_E² ≈ 9.8 m/s². Gravity decreases with altitude h as g_h = g(1 − 2h/R_E) and with depth d as g_d = g(1 − d/R_E).",
      stepByStepDerivation: {
        title: "Variation of Gravity with Altitude and Depth",
        steps: [
          "1. Surface gravity: g = G M / R².",
          "2. At altitude h: g_h = G M / (R + h)² = g (1 + h/R)⁻² ≈ g (1 − 2h/R) for h ≪ R.",
          "3. At depth d inside a uniform sphere: only mass inside sphere of radius (R−d) contributes:",
          "4. M_in = M (R−d)³ / R³ ⟹ g_d = G M_in / (R−d)² = g (1 − d/R).",
        ],
        result: "g_h ≈ g(1 − 2h/R)   |   g_d = g(1 − d/R)   |   At Earth center: g = 0",
      },
      variableBreakdown: [
        { symbol: "g", meaning: "Standard surface gravitational acceleration (~9.81 m/s²)" },
        { symbol: "R_E", meaning: "Earth mean radius (~6,371 km)" },
        { symbol: "h", meaning: "Altitude above ground level (m)" },
        { symbol: "d", meaning: "Depth below Earth's surface (m)" },
      ],
      examTrapOrInsight:
        "At the exact center of Earth (d = R_E), g = 0 m/s²! Gravity is maximum at the surface and decreases whether you climb upward into the atmosphere or drill downward toward the core.",
      realWorldApplication:
        "Gravimetric oil and mineral prospecting uses superconducting gravimeters to detect subterranean density anomalies from minuscule 1-part-in-a-billion deviations in local g.",
    },
    3: {
      conceptIntro:
        "Gravitational potential energy U(r) is the work done by an external agent bringing a mass m from infinity to radial distance r in a gravitational field.",
      physicalMechanism:
        "Because gravity is attractive and zero at infinity, gravitational potential energy is always negative: U(r) = −G·M·m / r. The negative sign signifies a bound state: work must be injected into the system to free the satellite from the gravitational well.",
      stepByStepDerivation: {
        title: "Integration of Gravitational Potential Energy",
        steps: [
          "1. Work done moving m from infinity to r: U(r) = −∫[∞ to r] F_g dr.",
          "2. Substitute F_g = −G M m / x²: U(r) = −∫[∞ to r] (G M m / x²) dx.",
          "3. Evaluate integral: U(r) = G M m [1/x][∞ to r] = −G M m / r.",
        ],
        result: "U(r) = −(G M m) / r   |   Gravitational Potential V(r) = −(G M) / r",
      },
      variableBreakdown: [
        { symbol: "U(r)", meaning: "Gravitational potential energy (negative for bound states, J)" },
        { symbol: "V(r)", meaning: "Gravitational potential per unit mass (J/kg)" },
        { symbol: "r", meaning: "Radial distance from center of mass M" },
      ],
      examTrapOrInsight:
        "The elementary formula U = mgh is merely a local linear approximation of U(r) valid only when elevation h is negligible compared to Earth's radius (h ≪ R). For space travel, you must use −GMm/r.",
      realWorldApplication:
        "GPS satellites experience different gravitational potentials at 20,200 km altitude than clocks on Earth's surface, requiring General Relativity corrections (+45 microseconds/day) to prevent navigation errors.",
    },
    4: {
      conceptIntro:
        "Escape velocity is the minimum launch speed required for a projectile to escape a celestial body's gravitational field permanently without additional propulsion.",
      physicalMechanism:
        "By energy conservation, total mechanical energy must be at least zero at infinity: E_total = K + U = ½ m v_esc² − G M m / R = 0. Solving yields v_esc = √(2 G M / R) = √(2 g R). For Earth, v_esc ≈ 11.2 km/s.",
      stepByStepDerivation: {
        title: "Derivation of Escape Velocity & Orbital Speed",
        steps: [
          "1. For circular orbit at surface: m (v_orb)² / R = G M m / R² ⟹ v_orb = √(G M / R) = √(g R) ≈ 7.9 km/s.",
          "2. For total escape: E_initial = ½ m v_esc² − G M m / R ≥ 0.",
          "3. Solve for v_esc: v_esc = √(2 G M / R) = √2 · v_orb.",
        ],
        result: "v_esc = √(2 g R) ≈ 11.2 km/s (Earth)   |   v_esc = √2 · v_orb",
      },
      variableBreakdown: [
        { symbol: "v_esc", meaning: "Escape speed from celestial surface (km/s)" },
        { symbol: "v_orb", meaning: "First cosmic orbital velocity near surface (~7.9 km/s)" },
        { symbol: "M", meaning: "Mass of planet or celestial body" },
      ],
      examTrapOrInsight:
        "Escape velocity is completely independent of the mass or direction of launch of the projectile (neglecting atmospheric drag). A feather and a rocket require the exact same 11.2 km/s to escape Earth.",
      realWorldApplication:
        "Interplanetary missions like NASA's Voyager and Artemis rockets must be boosted past 11.2 km/s using multistage chemical rockets and gravitational slingshots around Jupiter.",
    },
  },
};

