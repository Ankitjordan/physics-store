export interface SubtopicItem {
  id: string;
  title: string;
  description: string;
  keyFormula?: string;
}

export interface LearningChapter {
  slug: string;
  number: number;
  classGrade: "class-11" | "class-12";
  title: string;
  unit: string;
  part: 1 | 2;
  summary: string;
  keyFormulas: string[];
  subtopics: SubtopicItem[];
  simulationHref?: string;
  simulationName?: string;
}

export const CLASS_11_CHAPTERS: LearningChapter[] = [
  {
    slug: "units-and-measurements",
    number: 1,
    classGrade: "class-11",
    title: "Units and Measurements",
    unit: "Unit I: Physical World and Measurement",
    part: 1,
    summary:
      "Physics is a quantitative science based on measurement of physical quantities. This foundational chapter introduces standard international units (SI), dimensional analysis, and error propagation.",
    keyFormulas: [
      "[Force] = [M L T⁻²]",
      "[Work / Energy] = [M L² T⁻²]",
      "Relative Error = Δa / a_mean",
      "Percentage Error = (Δa / a_mean) × 100%",
    ],
    subtopics: [
      {
        id: "si-units",
        title: "The International System of Units (SI)",
        description:
          "Seven fundamental base units: Length (m), Mass (kg), Time (s), Electric Current (A), Temperature (K), Amount of Substance (mol), and Luminous Intensity (cd), along with supplementary radian and steradian.",
        keyFormula: "1 rad = 180° / π ≈ 57.3°",
      },
      {
        id: "measurement-errors",
        title: "Errors in Measurement & Significant Figures",
        description:
          "Systematic vs random errors, absolute error, relative error, and percentage error in physical measurements. Rules for determining significant figures in arithmetic operations.",
        keyFormula: "Δx = |x_measured − x_true|",
      },
      {
        id: "dimensional-analysis",
        title: "Dimensions of Physical Quantities",
        description:
          "Representing derived quantities in powers of base units M, L, T. Checking dimensional consistency of equations using the Principle of Homogeneity.",
        keyFormula: "[LHS] = [RHS]",
      },
      {
        id: "dimensional-applications",
        title: "Applications of Dimensional Formulae",
        description:
          "1. Conversion from one system of units to another. 2. Checking the correctness of physical relations. 3. Deriving relations between physical quantities using dimensional dependencies.",
        keyFormula: "n₂ = n₁ [M₁/M₂]^a [L₁/L₂]^b [T₁/T₂]^c",
      },
    ],
  },
  {
    slug: "motion-in-a-straight-line",
    number: 2,
    classGrade: "class-11",
    title: "Motion in a Straight Line",
    unit: "Unit II: Kinematics",
    part: 1,
    summary:
      "Rectilinear 1D kinematics describing position, displacement, speed, velocity, and uniform acceleration with coordinate geometry and differential calculus.",
    keyFormulas: [
      "v = u + a t",
      "s = u t + ½ a t²",
      "v² = u² + 2 a s",
      "s_n = u + ½ a (2n − 1)",
    ],
    subtopics: [
      {
        id: "position-displacement",
        title: "Position, Path Length & Displacement",
        description:
          "Scalar distance (total path length) versus vector displacement. Displacement can be positive, negative, or zero; distance traveled is always non-negative.",
        keyFormula: "Δx = x₂ − x₁",
      },
      {
        id: "speed-velocity",
        title: "Average & Instantaneous Velocity",
        description:
          "Average velocity represents overall displacement divided by elapsed time, while instantaneous velocity is the derivative of position with respect to time (dx/dt).",
        keyFormula: "v = lim(Δt→0) Δx/Δt = dx/dt",
      },
      {
        id: "acceleration",
        title: "Uniform & Non-Uniform Acceleration",
        description:
          "Rate of change of velocity. Graphical interpretation using x-t (slope gives velocity) and v-t graphs (slope gives acceleration, area under curve gives displacement).",
        keyFormula: "a = dv/dt = d²x/dt²",
      },
      {
        id: "kinematic-equations",
        title: "Kinematic Equations for Constant Acceleration",
        description:
          "Derivation of equations of motion using calculus and graphical methods. Free fall motion under uniform gravitational acceleration g = 9.8 m/s².",
        keyFormula: "v² = u² + 2as",
      },
      {
        id: "relative-velocity-1d",
        title: "Relative Velocity in One Dimension",
        description:
          "Velocity of an object A with respect to object B moving along the same straight line.",
        keyFormula: "v_AB = v_A − v_B",
      },
    ],
  },
  {
    slug: "motion-in-a-plane",
    number: 3,
    classGrade: "class-11",
    title: "Motion in a Plane",
    unit: "Unit II: Kinematics",
    part: 1,
    summary:
      "Two-dimensional kinematics with vector resolution, independent horizontal and vertical motions, parabolic projectile trajectories, and centripetal acceleration in circular motion.",
    keyFormulas: [
      "T = (2u sin θ) / g",
      "H_max = (u² sin² θ) / 2g",
      "R = (u² sin 2θ) / g",
      "a_c = v² / r = ω² r",
    ],
    simulationHref: "/simulations/projectile",
    simulationName: "Projectile Motion Visualizer",
    subtopics: [
      {
        id: "vectors-and-scalars",
        title: "Scalars, Vectors & Vector Operations",
        description:
          "Triangle and parallelogram laws of vector addition. Analytical method of vector addition and resolution into orthogonal rectangular components along x and y axes.",
        keyFormula: "R = √(A² + B² + 2AB cos θ)",
      },
      {
        id: "projectile-motion",
        title: "Projectile Motion & Parabolic Trajectory",
        description:
          "Motion in two dimensions under uniform vertical gravity. Horizontal velocity remains constant (u_x = u cos θ), while vertical velocity decelerates and reverses (u_y = u sin θ − gt).",
        keyFormula: "y = x tan θ − [g / (2u² cos² θ)] x²",
      },
      {
        id: "time-flight-range",
        title: "Time of Flight, Maximum Height & Range",
        description:
          "Derivation of total flight time, peak altitude, and maximum horizontal ground range. Maximum range occurs at launch angle θ = 45°.",
        keyFormula: "R_max = u² / g  (at θ = 45°)",
      },
      {
        id: "uniform-circular-motion",
        title: "Uniform Circular Motion & Centripetal Acceleration",
        description:
          "Particle moving in a circle of radius r at constant speed v. The velocity vector continuously changes direction, generating radially inward centripetal acceleration.",
        keyFormula: "a_c = v² / r = ω² r",
      },
    ],
  },
  {
    slug: "laws-of-motion",
    number: 4,
    classGrade: "class-11",
    title: "Laws of Motion",
    unit: "Unit III: Laws of Motion",
    part: 1,
    summary:
      "Newtonian dynamics: inertia, momentum, force, free-body diagrams, static & kinetic friction, and circular banking on curved roads.",
    keyFormulas: [
      "F_net = m · a",
      "f_s(max) = μ_s · N",
      "f_k = μ_k · N",
      "v_max = √[r g (μ + tan θ) / (1 − μ tan θ)]",
    ],
    simulationHref: "/simulations/laws-of-motion",
    simulationName: "Laws of Motion & Friction Lab",
    subtopics: [
      {
        id: "newtons-first-law",
        title: "Newton's First Law & Inertia",
        description:
          "A body continues in its state of rest or uniform motion in a straight line unless compelled by an external unbalanced force. Quantitative definition of inertia.",
        keyFormula: "Σ F_ext = 0 ⟹ a = 0",
      },
      {
        id: "newtons-second-third-law",
        title: "Second & Third Laws: Momentum & Reaction",
        description:
          "Rate of change of momentum is proportional to the applied force. To every action, there is always an equal and opposite reaction acting on different bodies.",
        keyFormula: "F = dp/dt = m · a",
      },
      {
        id: "friction-dynamics",
        title: "Friction: Static, Limiting & Kinetic",
        description:
          "Origin of contact resistance. Static friction f_s self-adjusts up to limiting threshold μ_s N. Once motion impends, kinetic friction f_k remains constant and opposes velocity.",
        keyFormula: "f_s ≤ μ_s N,  f_k = μ_k N",
      },
      {
        id: "inclined-plane",
        title: "Dynamics of a Block on an Incline",
        description:
          "Resolving gravity into mg sin θ along the plane and mg cos θ perpendicular to the plane. Impending motion, normal reaction, and acceleration down or up the slope.",
        keyFormula: "a = g (sin θ − μ_k cos θ)",
      },
      {
        id: "banked-roads",
        title: "Circular Motion & Banked Curves",
        description:
          "Centripetal force provided by friction and normal reaction component on curved roads. Optimal non-slip banking speed formula.",
        keyFormula: "v_opt = √(r g tan θ)",
      },
    ],
  },
  {
    slug: "work-energy-and-power",
    number: 5,
    classGrade: "class-11",
    title: "Work, Energy and Power",
    unit: "Unit IV: Work, Energy and Power",
    part: 1,
    summary:
      "Work done by constant and variable forces, scalar dot products, the Work-Energy Theorem, potential energy of springs and gravity, conservation of energy, and collisions.",
    keyFormulas: [
      "W = F · s = F s cos θ",
      "W_net = ΔK = ½ m v² − ½ m u²",
      "U_spring = ½ k x²",
      "P = dW/dt = F · v",
    ],
    simulationHref: "/simulations/work-energy",
    simulationName: "Work-Energy & Collisions Lab",
    subtopics: [
      {
        id: "work-definition",
        title: "Scalar Dot Product & Work Done",
        description:
          "Work as the scalar product of force and displacement vectors. Positive, negative, and zero work conditions.",
        keyFormula: "W = ∫ F(x) dx",
      },
      {
        id: "work-energy-theorem",
        title: "Work-Energy Theorem",
        description:
          "Work done by all forces (conservative, non-conservative, and external) on a particle equals the change in its kinetic energy.",
        keyFormula: "W_total = K_final − K_initial",
      },
      {
        id: "potential-energy",
        title: "Potential Energy & Conservative Forces",
        description:
          "Work done by conservative forces is path-independent. Mechanical energy conservation E = K + U.",
        keyFormula: "F_cons = −dU/dx",
      },
      {
        id: "collisions-1d",
        title: "Elastic & Inelastic Collisions in 1D",
        description:
          "Conservation of linear momentum in isolated systems. Coefficient of restitution e: perfectly elastic (e=1), inelastic (0 < e < 1), and perfectly plastic (e=0).",
        keyFormula: "e = −(v₂ − v₁) / (u₂ − u₁)",
      },
    ],
  },
  {
    slug: "rotational-motion",
    number: 6,
    classGrade: "class-11",
    title: "System of Particles & Rotational Motion",
    unit: "Unit V: Motion of System of Particles and Rigid Body",
    part: 1,
    summary:
      "Rigid body dynamics: center of mass, rotational kinematics, torque, angular momentum, moment of inertia, and rolling motion without slipping.",
    keyFormulas: [
      "R_cm = (Σ m_i r_i) / M",
      "τ = r × F = I · α",
      "L = r × p = I · ω",
      "K_rolling = ½ M v_cm² + ½ I_cm ω²",
    ],
    subtopics: [
      {
        id: "center-of-mass",
        title: "Center of Mass of Particles & Rigid Bodies",
        description:
          "The point where the total mass of the system can be considered concentrated for translational dynamics under external forces.",
        keyFormula: "M · a_cm = F_ext",
      },
      {
        id: "torque-angular-momentum",
        title: "Torque & Angular Momentum",
        description:
          "Rotational analogues of force and linear momentum. Conservation of angular momentum in the absence of external torque.",
        keyFormula: "τ_ext = dL/dt",
      },
      {
        id: "moment-of-inertia",
        title: "Moment of Inertia & Theorems",
        description:
          "Measure of rotational inertia I = Σ m_i r_i². Theorems of parallel axes (I = I_cm + Md²) and perpendicular axes (I_z = I_x + I_y).",
        keyFormula: "I = ∫ r² dm",
      },
      {
        id: "rolling-motion",
        title: "Rolling Without Slipping",
        description:
          "Combination of pure translational motion of center of mass and pure rotational motion about the center of mass. Acceleration down an inclined plane.",
        keyFormula: "a = (g sin θ) / [1 + (I_cm / M R²)]",
      },
    ],
  },
  {
    slug: "gravitation",
    number: 7,
    classGrade: "class-11",
    title: "Gravitation",
    unit: "Unit VI: Gravitation",
    part: 1,
    summary:
      "Kepler's planetary laws, Newton's universal law of gravitation, gravitational potential energy, escape velocity, and satellite orbital dynamics.",
    keyFormulas: [
      "F = G · (m₁ m₂) / r²",
      "v_orbit = √(G M / r)",
      "v_escape = √(2 G M / R) = √(2 g R)",
      "T² = [4π² / (G M)] · r³",
    ],
    simulationHref: "/simulations/gravitation",
    simulationName: "Gravitation & Satellite Lab",
    subtopics: [
      {
        id: "keplers-laws",
        title: "Kepler's Laws of Planetary Motion",
        description:
          "1. Law of Orbits (elliptical orbits with sun at one focus). 2. Law of Areas (areal velocity is constant). 3. Law of Periods (T² ∝ a³).",
        keyFormula: "dA/dt = L / (2m) = constant",
      },
      {
        id: "universal-gravitation",
        title: "Universal Gravitation & Acceleration g",
        description:
          "Inverse square law of gravity. Variation of g with height h above Earth, depth d below surface, and latitude due to Earth's rotation.",
        keyFormula: "g(h) ≈ g(0) · [1 − (2h / R)]",
      },
      {
        id: "gravitational-energy",
        title: "Gravitational Potential Energy & Escape Velocity",
        description:
          "Work done to move a mass from infinity to distance r. Minimum initial speed required for an object to escape Earth's gravitational influence.",
        keyFormula: "v_e = √(2gR) ≈ 11.2 km/s (on Earth)",
      },
      {
        id: "satellites",
        title: "Earth Satellites & Orbital Mechanics",
        description:
          "Circular orbital velocity, time period, and energy of an orbiting satellite. Geostationary (T = 24h, h ≈ 35,800 km) and Polar satellites.",
        keyFormula: "E_total = −(G M m) / (2r)",
      },
    ],
  },
  {
    slug: "mechanical-properties-of-solids",
    number: 8,
    classGrade: "class-11",
    title: "Mechanical Properties of Solids",
    unit: "Unit VII: Properties of Bulk Matter",
    part: 2,
    summary:
      "Elasticity, Hooke's law, stress-strain behavior of materials, Young's modulus, shear modulus, bulk modulus, and strain energy.",
    keyFormulas: [
      "Stress = Force / Area",
      "Strain = ΔL / L",
      "Y = (F / A) / (ΔL / L)",
      "U_elastic = ½ · Stress · Strain · Volume",
    ],
    subtopics: [
      {
        id: "elastic-behavior",
        title: "Elasticity, Stress and Strain",
        description:
          "Deforming force, restoring force, and atomic lattice springs. Longitudinal, shear, and volumetric stress and strain definitions.",
        keyFormula: "σ = F / A",
      },
      {
        id: "stress-strain-curve",
        title: "Stress-Strain Relationship",
        description:
          "Proportional limit, elastic limit (yield point), permanent set, ultimate tensile strength, and fracture point. Ductile vs brittle materials.",
        keyFormula: "σ = Y · ε  (within Hooke's limit)",
      },
      {
        id: "elastic-moduli",
        title: "Moduli of Elasticity (Y, B, η)",
        description:
          "Young's modulus for tensile deformation, Bulk modulus B for uniform compression, and Shear modulus η for tangential shear.",
        keyFormula: "B = −V (ΔP / ΔV)",
      },
    ],
  },
  {
    slug: "mechanical-properties-of-fluids",
    number: 9,
    classGrade: "class-11",
    title: "Mechanical Properties of Fluids",
    unit: "Unit VII: Properties of Bulk Matter",
    part: 2,
    summary:
      "Hydrostatics and hydrodynamics: Pascal's law, buoyancy, streamline flow, equation of continuity, Bernoulli's theorem, viscosity, and surface tension.",
    keyFormulas: [
      "P = P₀ + ρ g h",
      "A₁ v₁ = A₂ v₂",
      "P + ½ ρ v² + ρ g h = constant",
      "F_viscous = 6πηrv  (Stokes' Law)",
    ],
    simulationHref: "/simulations/fluid-mechanics",
    simulationName: "Fluid Mechanics & Venturi Lab",
    subtopics: [
      {
        id: "pascal-hydrostatics",
        title: "Fluid Pressure & Pascal's Principle",
        description:
          "Pressure applied to an enclosed incompressible fluid is transmitted undiminished throughout. Principles of hydraulic lifts and hydraulic brakes.",
        keyFormula: "F₁ / A₁ = F₂ / A₂",
      },
      {
        id: "continuity-equation",
        title: "Streamline Flow & Continuity Equation",
        description:
          "Conservation of mass in steady incompressible fluid flow. Flow speed is inversely proportional to cross-sectional area.",
        keyFormula: "A₁ v₁ = A₂ v₂",
      },
      {
        id: "bernoulli-principle",
        title: "Bernoulli's Theorem & Venturi Meter",
        description:
          "Conservation of energy for an ideal flowing fluid: sum of pressure energy, kinetic energy per unit volume, and potential energy per unit volume is constant.",
        keyFormula: "P₁ − P₂ = ½ ρ (v₂² − v₁²)",
      },
      {
        id: "viscosity-terminal-speed",
        title: "Viscosity, Stokes' Law & Terminal Speed",
        description:
          "Internal friction between fluid layers. Drag force on a sphere moving through a viscous fluid and terminal steady settling velocity.",
        keyFormula: "v_t = [2r² (ρ − σ) g] / (9η)",
      },
      {
        id: "surface-tension",
        title: "Surface Tension & Capillarity",
        description:
          "Surface energy per unit area, excess pressure inside liquid drops and soap bubbles, and capillary rise in narrow tubes.",
        keyFormula: "ΔP_bubble = 4T / r,  h = (2T cos θ) / (r ρ g)",
      },
    ],
  },
  {
    slug: "thermal-properties-of-matter",
    number: 10,
    classGrade: "class-11",
    title: "Thermal Properties of Matter",
    unit: "Unit VII: Properties of Bulk Matter",
    part: 2,
    summary:
      "Temperature, calorimetry, thermal expansion of solids and liquids, specific heat capacities, phase change latent heats, and modes of heat transfer.",
    keyFormulas: [
      "ΔL = L₀ · α · ΔT",
      "Q = m · c · ΔT",
      "Q = m · L  (Phase change)",
      "dQ/dt = −k A (dT/dx)",
    ],
    simulationHref: "/simulations/thermal-physics",
    simulationName: "Thermal Expansion & Calorimetry Lab",
    subtopics: [
      {
        id: "temperature-expansion",
        title: "Thermal Expansion of Solids",
        description:
          "Linear (α), superficial (β ≈ 2α), and cubical (γ ≈ 3α) coefficients of thermal expansion. Thermal stress in rigidly clamped bars.",
        keyFormula: "ΔL = L₀ · α · ΔT",
      },
      {
        id: "calorimetry-specific-heat",
        title: "Specific Heat Capacity & Calorimetry",
        description:
          "Heat required to raise the temperature of unit mass by 1°C. Principle of mixtures: Heat lost by hot body = Heat gained by cold body.",
        keyFormula: "Q = m · c · ΔT",
      },
      {
        id: "phase-change-latent-heat",
        title: "Phase Changes & Latent Heat",
        description:
          "Isothermal absorption or release of heat during melting (latent heat of fusion) and boiling (latent heat of vaporization).",
        keyFormula: "Q = m · L_f  or  m · L_v",
      },
      {
        id: "heat-transfer",
        title: "Conduction, Convection & Radiation",
        description:
          "Thermal conductivity k, Fourier's law, Stefan-Boltzmann law of blackbody radiation (E = σ T⁴), and Newton's law of cooling.",
        keyFormula: "dT/dt = −K (T − T_env)",
      },
    ],
  },
  {
    slug: "thermodynamics",
    number: 11,
    classGrade: "class-11",
    title: "Thermodynamics",
    unit: "Unit VIII: Thermodynamics",
    part: 2,
    summary:
      "Thermal equilibrium, first law of thermodynamics, work in isobaric, isothermal, isochoric and adiabatic processes, second law, and heat engine efficiency.",
    keyFormulas: [
      "ΔQ = ΔU + ΔW",
      "W_isothermal = n R T ln(V₂ / V₁)",
      "P V^γ = constant  (Adiabatic)",
      "η_carnot = 1 − (T_cold / T_hot)",
    ],
    subtopics: [
      {
        id: "zeroth-first-law",
        title: "Zeroth & First Laws of Thermodynamics",
        description:
          "Zeroth law defines temperature. First law is the principle of conservation of energy: heat added to a system equals increase in internal energy plus work done.",
        keyFormula: "ΔQ = ΔU + P ΔV",
      },
      {
        id: "thermodynamic-processes",
        title: "Isothermal, Adiabatic & Isochoric Processes",
        description:
          "PV diagrams, work done during quasi-static expansions, and Mayer's relation (C_p − C_v = R) for ideal gases.",
        keyFormula: "W_adiabatic = (P₁V₁ − P₂V₂) / (γ − 1)",
      },
      {
        id: "second-law-engines",
        title: "Second Law of Thermodynamics & Carnot Engine",
        description:
          "Kelvin-Planck statement (no heat engine can be 100% efficient) and Clausius statement (heat cannot spontaneously flow from cold to hot). Carnot cycle efficiency.",
        keyFormula: "η = W / Q_in = 1 − (T₂ / T₁)",
      },
    ],
    simulationHref: "/simulations/thermodynamics",
    simulationName: "Thermodynamics Lab",
  },
  {
    slug: "kinetic-theory-of-gases",
    number: 12,
    classGrade: "class-11",
    title: "Kinetic Theory of Gases",
    unit: "Unit IX: Kinetic Theory of Gases",
    part: 2,
    summary:
      "Microscopic statistical behavior of ideal gases, derivation of pressure from elastic wall collisions, RMS velocity, law of equipartition, and degrees of freedom.",
    keyFormulas: [
      "P = ⅓ · ρ · v_rms²",
      "v_rms = √(3 k_B T / m) = √(3 R T / M)",
      "⟨E_k⟩ = ³⁄₂ · k_B · T",
      "λ_mfp = 1 / (√2 · π n d²)",
    ],
    simulationHref: "/simulations/kinetic-theory",
    simulationName: "Kinetic Theory & Pressure Lab",
    subtopics: [
      {
        id: "ideal-gas-equation",
        title: "Ideal Gas Law & Postulates",
        description:
          "Macroscopic gas laws (Boyle, Charles, Gay-Lussac) unified into PV = nRT = N k_B T. Molecular size is negligible compared to intermolecular distance.",
        keyFormula: "P V = N k_B T",
      },
      {
        id: "pressure-rms-derivation",
        title: "Kinetic Pressure Derivation & RMS Speed",
        description:
          "Continuous elastic collisions of molecules against container walls transfer momentum 2mv_x, generating macroscopic pressure.",
        keyFormula: "P = ⅓ · (N m / V) · v_rms²",
      },
      {
        id: "equipartition-specific-heats",
        title: "Law of Equipartition of Energy",
        description:
          "Each independent degree of freedom contributes ½ k_B T of thermal energy per molecule. Prediction of C_v, C_p, and γ = C_p/C_v for monoatomic, diatomic, and polyatomic gases.",
        keyFormula: "E_internal = (f / 2) · N k_B T",
      },
      {
        id: "mean-free-path",
        title: "Mean Free Path",
        description:
          "Average distance traversed by a gas molecule between successive elastic collisions with neighboring molecules.",
        keyFormula: "λ = 1 / (√2 · n π d²)",
      },
    ],
  },
  {
    slug: "oscillations",
    number: 13,
    classGrade: "class-11",
    title: "Oscillations",
    unit: "Unit X: Oscillations and Waves",
    part: 2,
    summary:
      "Simple harmonic motion (SHM), Hooke's restoring force, spring-mass systems, nonlinear and small-angle simple pendulum, energy interchange, and resonance.",
    keyFormulas: [
      "x(t) = A · cos(ω t + φ)",
      "T = 2π √(m / k)",
      "T_pendulum = 2π √(L / g)",
      "E_total = ½ k A²",
    ],
    simulationHref: "/simulations/shm",
    simulationName: "SHM & Simple Pendulum Visualizer",
    subtopics: [
      {
        id: "shm-kinematics",
        title: "Simple Harmonic Motion Kinematics",
        description:
          "Restoring force directly proportional to displacement F = −kx. Displacement, velocity v(t) = −ωA sin(ωt), and acceleration a(t) = −ω²x(t).",
        keyFormula: "d²x/dt² + ω² x = 0",
      },
      {
        id: "spring-mass-system",
        title: "Spring-Mass Oscillator",
        description:
          "Frequency and time period of horizontal and vertical spring-mass oscillators. Equivalent spring constants in series and parallel arrangements.",
        keyFormula: "ω = √(k / m),  T = 2π √(m / k)",
      },
      {
        id: "simple-pendulum",
        title: "The Simple Pendulum",
        description:
          "Torque-driven rotational oscillation. For small initial angular displacement (θ < 15°), sin θ ≈ θ yields linear SHM with period independent of bob mass.",
        keyFormula: "T = 2π √(L / g)",
      },
      {
        id: "energy-in-shm",
        title: "Energy Conservation in SHM",
        description:
          "Continuous interchange between kinetic energy (maximum at mean position x=0) and potential energy (maximum at extremes x=±A). Total mechanical energy remains constant.",
        keyFormula: "E = ½ k x² + ½ m v² = ½ k A²",
      },
    ],
  },
  {
    slug: "waves",
    number: 14,
    classGrade: "class-11",
    title: "Waves",
    unit: "Unit X: Oscillations and Waves",
    part: 2,
    summary:
      "Transverse and longitudinal mechanical wave propagation, wave speed relation v = f λ, principle of superposition, standing waves in strings and pipes, and beats.",
    keyFormulas: [
      "v = f · λ = ω / k",
      "y(x,t) = A · sin(k x − ω t)",
      "v_string = √(T / μ)",
      "f_beat = |f₁ − f₂|",
    ],
    simulationHref: "/simulations/waves",
    simulationName: "Waves & Superposition Simulator",
    subtopics: [
      {
        id: "transverse-longitudinal",
        title: "Transverse vs Longitudinal Waves",
        description:
          "In transverse waves, particles oscillate perpendicular to wave propagation (e.g. string waves). In longitudinal waves, particles oscillate parallel to wave propagation (e.g. sound compressions & rarefactions).",
        keyFormula: "v = f · λ",
      },
      {
        id: "wave-equation",
        title: "Displacement Relation of a Progressive Wave",
        description:
          "Sinusoidal travelling harmonic wave equation. Wave number k = 2π/λ, angular frequency ω = 2πf, and particle velocity v_p = ∂y/∂t.",
        keyFormula: "y(x,t) = A sin(kx − ωt)",
      },
      {
        id: "speed-of-waves",
        title: "Speed of Mechanical Waves",
        description:
          "Speed of transverse waves on a stretched string v = √(T/μ) and speed of sound in gases using Newton's formula with Laplace's adiabatic correction.",
        keyFormula: "v_sound = √(γ P / ρ)",
      },
      {
        id: "standing-waves",
        title: "Superposition & Standing Waves",
        description:
          "Interference of two identical waves travelling in opposite directions. Formation of stationary nodes (zero amplitude) and antinodes (maximum amplitude).",
        keyFormula: "y = 2A sin(kx) cos(ωt)",
      },
      {
        id: "beats",
        title: "Acoustic Beats & Normal Modes",
        description:
          "Periodic variation in sound intensity resulting from the superposition of two waves of slightly differing frequencies.",
        keyFormula: "f_beat = |f₁ − f₂|",
      },
    ],
  },
];

export const CLASS_12_CHAPTERS: LearningChapter[] = [
  {
    slug: "electric-charges-and-fields",
    number: 1,
    classGrade: "class-12",
    title: "Electric Charges and Fields",
    unit: "Unit I: Electrostatics",
    part: 1,
    summary:
      "Quantization and conservation of electric charge, Coulomb's inverse square law, electric field intensity and field lines, electric dipole dynamics, and Gauss's law with spherical, planar and cylindrical applications.",
    keyFormulas: [
      "F = [1 / (4πε₀)] · (|q₁ q₂| / r²)",
      "E = F / q₀",
      "p = q · (2a)",
      "Φ = ∮ E · dA = q_enclosed / ε₀",
    ],
    subtopics: [
      {
        id: "coulombs-law",
        title: "Electric Charge & Coulomb's Law",
        description:
          "Fundamental properties of charge (quantization q = ne, conservation, additivity). Force between two stationary point charges in vacuum and dielectrics.",
        keyFormula: "F = (1 / 4πε₀) · (q₁q₂ / r²)",
      },
      {
        id: "electric-field",
        title: "Electric Field & Field Lines",
        description:
          "Electric field vector as force per unit test charge. Properties of electrostatic field lines and electric flux definition.",
        keyFormula: "E = (1 / 4πε₀) · (q / r²) r̂",
      },
      {
        id: "electric-dipole",
        title: "Electric Dipole & Torque",
        description:
          "Pair of equal and opposite charges separated by 2a. Electric field on axial and equatorial lines, and torque τ = p × E in uniform electric fields.",
        keyFormula: "τ = p × E = p E sin θ",
      },
      {
        id: "gauss-law",
        title: "Gauss's Law & Symmetrical Applications",
        description:
          "Total electric flux through any closed Gaussian surface equals enclosed charge divided by ε₀. Field of infinite line charge, infinite plane sheet, and thin spherical shell.",
        keyFormula: "E_wire = λ / (2πε₀r),  E_sheet = σ / (2ε₀)",
      },
    ],
  },
  {
    slug: "electrostatic-potential-and-capacitance",
    number: 2,
    classGrade: "class-12",
    title: "Electrostatic Potential & Capacitance",
    unit: "Unit I: Electrostatics",
    part: 1,
    summary:
      "Conservative work in electric fields, electrostatic potential, equipotential surfaces, potential energy of charge systems, dielectric polarization, and parallel plate capacitors.",
    keyFormulas: [
      "V = (1 / 4πε₀) · (q / r)",
      "C = Q / V",
      "C_parallel = (K ε₀ A) / d",
      "U_cap = ½ C V² = ½ (Q² / C)",
    ],
    subtopics: [
      {
        id: "electrostatic-potential",
        title: "Electric Potential & Potential Difference",
        description:
          "Work done per unit positive charge in bringing it from infinity to distance r. Relation between electric field and gradient of electric potential.",
        keyFormula: "E = −dV/dr",
      },
      {
        id: "equipotential-surfaces",
        title: "Equipotential Surfaces & System Energy",
        description:
          "Surfaces having identical potential at all points; electric field lines are always perpendicular to equipotential surfaces. Electrostatic potential energy of charge configurations.",
        keyFormula: "U = (1 / 4πε₀) · (q₁q₂ / r₁₂)",
      },
      {
        id: "capacitors-dielectrics",
        title: "Capacitance of Parallel Plate Capacitors",
        description:
          "Capacitance defined as charge stored per volt. Effect of inserting dielectric slabs on capacitance, electric field, and stored electrostatic energy.",
        keyFormula: "C = ε₀ A / d",
      },
      {
        id: "combination-capacitors",
        title: "Series & Parallel Combinations of Capacitors",
        description:
          "Equivalent capacitance: 1/C_s = 1/C₁ + 1/C₂ in series; C_p = C₁ + C₂ in parallel. Energy density of the electrostatic field.",
        keyFormula: "u_E = ½ ε₀ E²",
      },
    ],
  },
  {
    slug: "current-electricity",
    number: 3,
    classGrade: "class-12",
    title: "Current Electricity",
    unit: "Unit II: Current Electricity",
    part: 1,
    summary:
      "Electric current, microscopic electron drift velocity, Ohm's law, resistivity, temperature dependence, Kirchhoff's circuit rules, and Wheatstone bridge balance.",
    keyFormulas: [
      "I = n A e v_d",
      "V = I · R",
      "R = ρ · (L / A)",
      "P = V · I = I² R = V² / R",
    ],
    subtopics: [
      {
        id: "drift-velocity",
        title: "Electric Current & Drift Velocity",
        description:
          "Net flow of electrons under applied electric field. Microscopic relation between drift velocity, relaxation time τ, and current density J.",
        keyFormula: "v_d = (e E τ) / m,  J = n e v_d = σ E",
      },
      {
        id: "ohms-law-resistivity",
        title: "Ohm's Law, Resistivity & Temperature Dependence",
        description:
          "Ohmic vs non-ohmic devices. Temperature coefficient of resistance α and color coding of carbon resistors.",
        keyFormula: "R(T) = R₀ [1 + α (T − T₀)]",
      },
      {
        id: "kirchhoffs-rules",
        title: "Kirchhoff's Laws (KCL & KVL)",
        description:
          "1. Junction Rule: Conservation of electric charge (Σ I = 0). 2. Loop Rule: Conservation of energy in a closed loop (Σ ΔV = 0).",
        keyFormula: "Σ I_in = Σ I_out,  Σ ε = Σ I R",
      },
      {
        id: "wheatstone-bridge",
        title: "Wheatstone Bridge & Potentiometer",
        description:
          "Balanced null deflection bridge condition for measuring unknown resistances with high precision.",
        keyFormula: "P / Q = R / S  (at null balance)",
      },
    ],
  },
  {
    slug: "moving-charges-and-magnetism",
    number: 4,
    classGrade: "class-12",
    title: "Moving Charges and Magnetism",
    unit: "Unit III: Magnetic Effects of Current and Magnetism",
    part: 1,
    summary:
      "Lorentz magnetic force, Biot-Savart law, circular current loop magnetic fields, Ampere's circuital law, solenoids, force between parallel currents, and moving coil galvanometers.",
    keyFormulas: [
      "F = q (E + v × B)",
      "dB = (μ₀ / 4π) · [I dl × r̂ / r²]",
      "∮ B · dl = μ₀ I_enclosed",
      "F/L = (μ₀ I₁ I₂) / (2π d)",
    ],
    subtopics: [
      {
        id: "lorentz-force",
        title: "Lorentz Force & Cyclotron Motion",
        description:
          "Magnetic force on moving charge F_m = q(v × B). Helical and circular trajectory of charged particles in uniform magnetic fields.",
        keyFormula: "r = (m v) / (q B)",
      },
      {
        id: "biot-savart-law",
        title: "Biot-Savart Law & Circular Loops",
        description:
          "Magnetic field generated by infinitesimal current element Idl. Field on the axial line and center of a circular current carrying coil.",
        keyFormula: "B_center = (μ₀ N I) / (2R)",
      },
      {
        id: "amperes-law",
        title: "Ampere's Circuital Law & Solenoids",
        description:
          "Line integral of magnetic field around closed loop. Field inside a long ideal solenoid and toroidal coil.",
        keyFormula: "B_solenoid = μ₀ n I",
      },
      {
        id: "galvanometer",
        title: "Moving Coil Galvanometer",
        description:
          "Torque on rectangular current loop in radial magnetic field. Conversion of galvanometer into ammeter (shunt) and voltmeter (series resistance).",
        keyFormula: "τ = N I A B = k θ",
      },
    ],
  },
  {
    slug: "magnetism-and-matter",
    number: 5,
    classGrade: "class-12",
    title: "Magnetism and Matter",
    unit: "Unit III: Magnetic Effects of Current and Magnetism",
    part: 1,
    summary:
      "Bar magnets as equivalent solenoids, Gauss's law for magnetism, Earth's magnetic elements, and classification of magnetic materials into diamagnetic, paramagnetic, and ferromagnetic.",
    keyFormulas: [
      "∮ B · dA = 0",
      "B_axial ≈ (μ₀ / 4π) · (2M / r³)",
      "M_net = χ · H",
      "B = μ₀ (H + M)",
    ],
    subtopics: [
      {
        id: "bar-magnet",
        title: "Bar Magnet as Equivalent Solenoid",
        description:
          "Magnetic dipole moment M = m(2l). Potential energy of a magnetic dipole in external uniform B field: U = −M · B.",
        keyFormula: "U = −M · B = −M B cos θ",
      },
      {
        id: "gauss-law-magnetism",
        title: "Gauss's Law for Magnetism",
        description:
          "Net magnetic flux through any closed surface is always zero, demonstrating that magnetic monopoles do not exist.",
        keyFormula: "∮ B · dA = 0",
      },
      {
        id: "magnetic-materials",
        title: "Dia-, Para- and Ferromagnetism",
        description:
          "Classification of magnetic materials based on magnetic susceptibility χ and relative permeability μ_r. Curie's law for paramagnetism.",
        keyFormula: "χ_para = C / T  (Curie's Law)",
      },
    ],
  },
  {
    slug: "electromagnetic-induction",
    number: 6,
    classGrade: "class-12",
    title: "Electromagnetic Induction",
    unit: "Unit IV: Electromagnetic Induction and Alternating Currents",
    part: 1,
    summary:
      "Magnetic flux, Faraday's laws of induction, Lenz's law of conservation of energy, motional electromotive force (EMF), eddy currents, self and mutual inductance, and AC generator principles.",
    keyFormulas: [
      "ε = −dΦ_B / dt",
      "ε_motional = B · v · L",
      "ε_self = −L · (dI / dt)",
      "U_magnetic = ½ L I²",
    ],
    subtopics: [
      {
        id: "faraday-lenz-law",
        title: "Faraday's & Lenz's Laws of Induction",
        description:
          "Induced EMF is proportional to time rate of change of magnetic flux. Direction of induced current opposes the change causing it.",
        keyFormula: "ε = −N (dΦ / dt)",
      },
      {
        id: "motional-emf",
        title: "Motional EMF & Eddy Currents",
        description:
          "EMF generated across conducting rod moving perpendicular to uniform magnetic field. Applications and damping of eddy currents.",
        keyFormula: "ε = B v L",
      },
      {
        id: "inductance",
        title: "Self & Mutual Inductance",
        description:
          "Inertia of electric circuits: self-inductance L of solenoids and mutual inductance M between coupled coils.",
        keyFormula: "L = μ₀ n² A l",
      },
      {
        id: "ac-generator",
        title: "AC Generator Working Principle",
        description:
          "Rotating armature coil inside permanent magnetic field produces sinusoidal alternating EMF.",
        keyFormula: "ε = ε₀ sin(ω t) = N B A ω sin(ω t)",
      },
    ],
  },
  {
    slug: "alternating-current",
    number: 7,
    classGrade: "class-12",
    title: "Alternating Current",
    unit: "Unit IV: Electromagnetic Induction and Alternating Currents",
    part: 1,
    summary:
      "Sinusoidal AC voltage and current, RMS and peak values, phasor diagrams for resistor, inductor, and capacitor, series LCR circuits, electrical resonance, power factor, and transformers.",
    keyFormulas: [
      "V_rms = V₀ / √2 ≈ 0.707 V₀",
      "X_L = ω L,  X_C = 1 / (ω C)",
      "Z = √[R² + (X_L − X_C)²]",
      "ω_resonance = 1 / √(L C)",
    ],
    subtopics: [
      {
        id: "ac-circuits-phasors",
        title: "AC Across R, L, and C & Phasors",
        description:
          "Current in phase with voltage across R, lags by 90° across ideal inductor L, and leads by 90° across ideal capacitor C.",
        keyFormula: "X_L = 2π f L,  X_C = 1 / (2π f C)",
      },
      {
        id: "lcr-resonance",
        title: "Series LCR Circuit & Resonance",
        description:
          "Total circuit impedance Z. Resonant frequency when inductive reactance equals capacitive reactance, minimizing impedance to Z = R.",
        keyFormula: "f_r = 1 / (2π √(LC))",
      },
      {
        id: "power-in-ac",
        title: "Power in AC Circuits & Power Factor",
        description:
          "Average power dissipated P_avg = V_rms I_rms cos φ. Wattless current in purely reactive circuits (cos φ = 0).",
        keyFormula: "P_avg = V_rms I_rms cos φ",
      },
      {
        id: "transformer",
        title: "Transformers & Step-Up / Step-Down",
        description:
          "Mutual induction device for stepping voltage levels. Turns ratio and energy losses in real transformers.",
        keyFormula: "V_s / V_p = N_s / N_p = I_p / I_s",
      },
    ],
  },
  {
    slug: "electromagnetic-waves",
    number: 8,
    classGrade: "class-12",
    title: "Electromagnetic Waves",
    unit: "Unit V: Electromagnetic Waves",
    part: 1,
    summary:
      "Maxwell's displacement current, unification of electricity and magnetism, transverse electromagnetic wave propagation in vacuum, and the complete electromagnetic spectrum.",
    keyFormulas: [
      "c = 1 / √(μ₀ ε₀) ≈ 3 × 10⁸ m/s",
      "c = E₀ / B₀",
      "I_d = ε₀ · (dΦ_E / dt)",
      "Energy Density u = ½ ε₀ E² + ½ (B² / μ₀)",
    ],
    subtopics: [
      {
        id: "displacement-current",
        title: "Displacement Current & Maxwell's Fix",
        description:
          "Maxwell extended Ampere's circuital law by demonstrating that time-varying electric fields generate magnetic fields.",
        keyFormula: "∮ B · dl = μ₀ I_c + μ₀ ε₀ (dΦ_E / dt)",
      },
      {
        id: "em-wave-properties",
        title: "Characteristics of EM Waves",
        description:
          "Electric and magnetic field vectors oscillate sinusoidally in perpendicular planes, both transverse to direction of propagation.",
        keyFormula: "E = c · B",
      },
      {
        id: "em-spectrum",
        title: "The Electromagnetic Spectrum",
        description:
          "Wavelength and frequency ranges and practical applications: Radio waves, Microwaves, Infrared, Visible light, Ultraviolet, X-rays, Gamma rays.",
        keyFormula: "c = ν · λ",
      },
    ],
  },
  {
    slug: "ray-optics-and-optical-instruments",
    number: 9,
    classGrade: "class-12",
    title: "Ray Optics and Optical Instruments",
    unit: "Unit VI: Optics",
    part: 2,
    summary:
      "Reflection, refraction, Snell's law, total internal reflection, lens maker's formula, prism dispersion, magnifying powers of compound microscopes and astronomical telescopes.",
    keyFormulas: [
      "(1 / v) + (1 / u) = 1 / f  (Mirror)",
      "(1 / v) − (1 / u) = 1 / f  (Lens)",
      "1 / f = (μ − 1) · [(1 / R₁) − (1 / R₂)]",
      "m_microscope ≈ −(L / f₀) · (D / f_e)",
    ],
    subtopics: [
      {
        id: "refraction-tir",
        title: "Refraction & Total Internal Reflection (TIR)",
        description:
          "Snell's law of refraction. Critical angle θ_c and total internal reflection applications in optical fibers and prisms.",
        keyFormula: "sin θ_c = 1 / μ",
      },
      {
        id: "lenses-refraction",
        title: "Refraction at Spherical Surfaces & Thin Lenses",
        description:
          "Lens Maker's formula connecting focal length to radii of curvature and refractive index. Thin lens combination in contact.",
        keyFormula: "1 / f_comb = 1 / f₁ + 1 / f₂",
      },
      {
        id: "prisms-dispersion",
        title: "Refraction Through a Glass Prism",
        description:
          "Angle of deviation δ and angle of minimum deviation D_m relation with prism refractive index.",
        keyFormula: "μ = sin[(A + D_m)/2] / sin(A/2)",
      },
      {
        id: "optical-instruments",
        title: "Microscopes and Telescopes",
        description:
          "Magnifying power and ray diagrams for simple microscope, compound microscope, and astronomical refracting/reflecting telescopes.",
        keyFormula: "m_telescope = −f₀ / f_e",
      },
    ],
  },
  {
    slug: "wave-optics",
    number: 10,
    classGrade: "class-12",
    title: "Wave Optics",
    unit: "Unit VI: Optics",
    part: 2,
    summary:
      "Wave nature of light: Huygens' principle, reflection and refraction wavefront proofs, coherent sources, Young's Double Slit Experiment (YDSE), fringe width derivation, and single-slit diffraction.",
    keyFormulas: [
      "β = (λ · D) / d",
      "Path Difference Δx = d sin θ ≈ (y · d) / D",
      "Bright Fringe: Δx = n λ",
      "Dark Fringe: Δx = (2n − 1) · (λ / 2)",
    ],
    subtopics: [
      {
        id: "huygens-principle",
        title: "Huygens' Wavefront Principle",
        description:
          "Every point on a wavefront acts as a secondary source of spherical wavelets. Geometric proof of Snell's law and law of reflection.",
        keyFormula: "v₁ / v₂ = sin i / sin r = μ",
      },
      {
        id: "ydse-interference",
        title: "Interference & Young's Double Slit Experiment",
        description:
          "Coherent wave superposition. Derivation of fringe width β, condition for constructive (maxima) and destructive (minima) interference.",
        keyFormula: "β = (λ D) / d",
      },
      {
        id: "single-slit-diffraction",
        title: "Diffraction at a Single Slit",
        description:
          "Bending of light around edges. Central diffraction maximum width and angular spread of secondary minima.",
        keyFormula: "a sin θ = n λ  (Minima condition)",
      },
    ],
  },
  {
    slug: "dual-nature-of-radiation-and-matter",
    number: 11,
    classGrade: "class-12",
    title: "Dual Nature of Radiation & Matter",
    unit: "Unit VII: Dual Nature of Radiation and Matter",
    part: 2,
    summary:
      "Photoelectric effect, Hertz observations, Einstein's photon hypothesis, stopping potential, work function, and de Broglie matter waves of moving particles.",
    keyFormulas: [
      "K_max = h ν − Φ₀ = e · V₀",
      "h ν = h ν₀ + ½ m v_max²",
      "λ_deBroglie = h / p = h / (m v)",
      "λ_electron = 1.227 / √V  nm",
    ],
    subtopics: [
      {
        id: "photoelectric-effect",
        title: "Photoelectric Effect & Characteristics",
        description:
          "Instantaneous emission of electrons when incident light frequency exceeds threshold frequency ν₀. Dependence on intensity vs frequency.",
        keyFormula: "e V₀ = K_max",
      },
      {
        id: "einstein-equation",
        title: "Einstein's Photoelectric Equation",
        description:
          "Light travels as discrete quanta (photons) with energy E = hν. Successful explanation of stopping potential and threshold frequency.",
        keyFormula: "h ν = Φ₀ + K_max",
      },
      {
        id: "de-broglie-wavelength",
        title: "de Broglie Wavelength of Matter Waves",
        description:
          "Wave-particle duality: material particles in motion possess wave characteristics with wavelength inversely proportional to momentum.",
        keyFormula: "λ = h / √(2 m q V)",
      },
    ],
  },
  {
    slug: "atoms",
    number: 12,
    classGrade: "class-12",
    title: "Atoms",
    unit: "Unit VIII: Atoms and Nuclei",
    part: 2,
    summary:
      "Alpha particle scattering, Rutherford nuclear atom, Bohr postulates of hydrogen atom, quantized orbital radii, energy levels, and emission spectral series.",
    keyFormulas: [
      "L = m v r = (n h) / (2π)",
      "r_n = (n² h² ε₀) / (π m e²) = n² a₀",
      "E_n = −13.6 / n²  eV",
      "1 / λ = R_H · [(1 / n₁²) − (1 / n₂²)]",
    ],
    subtopics: [
      {
        id: "rutherford-model",
        title: "Alpha Particle Scattering & Nuclear Atom",
        description:
          "Geiger-Marsden experiment: discovery of the dense positively charged atomic nucleus and limitation of classical Maxwell radiation.",
        keyFormula: "N(θ) ∝ 1 / sin⁴(θ/2)",
      },
      {
        id: "bohr-postulates",
        title: "Bohr's Postulates for Hydrogen Atom",
        description:
          "1. Stable non-radiating stationary orbits. 2. Quantization of angular momentum. 3. Transition photon emission E_f − E_i = hν.",
        keyFormula: "m v r = n ħ = (n h) / (2π)",
      },
      {
        id: "hydrogen-energy-spectra",
        title: "Energy Levels & Hydrogen Spectral Series",
        description:
          "Lyman (UV), Balmer (Visible), Paschen (Infrared), Brackett, and Pfund emission series predicted by Rydberg formula.",
        keyFormula: "1 / λ = R · [1/n₁² − 1/n₂²]",
      },
    ],
  },
  {
    slug: "nuclei",
    number: 13,
    classGrade: "class-12",
    title: "Nuclei",
    unit: "Unit VIII: Atoms and Nuclei",
    part: 2,
    summary:
      "Nuclear composition, nuclear density, strong nuclear force, mass-energy equivalence, mass defect, binding energy per nucleon curve, nuclear fission, and fusion.",
    keyFormulas: [
      "R = R₀ · A^(1/3)  (R₀ ≈ 1.2 fm)",
      "E = Δm · c²",
      "Δm = [Z m_p + (A − Z) m_n] − M_nucleus",
      "BE / A = (Δm · c²) / A",
    ],
    subtopics: [
      {
        id: "nuclear-size-density",
        title: "Composition & Size of the Nucleus",
        description:
          "Protons and neutrons inside nucleus. Nuclear volume is directly proportional to mass number A; nuclear matter density is constant (~2.3 × 10¹⁷ kg/m³).",
        keyFormula: "R = R₀ A^{1/3}",
      },
      {
        id: "binding-energy",
        title: "Mass Defect & Binding Energy Curve",
        description:
          "Discrepancy between mass of separated nucleons and bounded nucleus. Peak of binding energy per nucleon curve near Iron (Fe-56) explaining fission and fusion.",
        keyFormula: "BE = Δm × 931.5 MeV",
      },
      {
        id: "nuclear-reactions",
        title: "Nuclear Fission and Nuclear Fusion",
        description:
          "Splitting of heavy nuclei (U-235) in nuclear reactors and fusion of light hydrogen isotopes into helium powering stars.",
        keyFormula: "²H + ³H ⟶ ⁴He + n + 17.6 MeV",
      },
    ],
  },
  {
    slug: "semiconductor-electronics",
    number: 14,
    classGrade: "class-12",
    title: "Semiconductor Electronics: Materials & Devices",
    unit: "Unit IX: Electronic Devices",
    part: 2,
    summary:
      "Energy band gap (valence & conduction bands), intrinsic and extrinsic semiconductors (n-type and p-type), p-n junction formation, forward/reverse bias characteristics, and half-wave/full-wave diode rectifiers.",
    keyFormulas: [
      "n_e · n_h = n_i²  (Mass Action Law)",
      "I = I_e + I_h",
      "I_net = I_s · [e^(qV / η k_B T) − 1]",
      "Efficiency_fullwave ≈ 81.2%",
    ],
    subtopics: [
      {
        id: "energy-bands",
        title: "Energy Bands in Solids & Semiconductors",
        description:
          "Conductors (overlapping bands), Insulators (large forbidden energy gap E_g > 3 eV), and Semiconductors (small band gap E_g < 3 eV, e.g. Si: 1.1 eV, Ge: 0.7 eV).",
        keyFormula: "E_g = E_conduction − E_valence",
      },
      {
        id: "intrinsic-extrinsic",
        title: "Intrinsic & Extrinsic Doping (n-type, p-type)",
        description:
          "Pure silicon vs doping with pentavalent donors (P, As) creating n-type (electrons dominant) or trivalent acceptors (B, Al) creating p-type (holes dominant).",
        keyFormula: "n_e · n_h = n_i²",
      },
      {
        id: "pn-junction-diode",
        title: "p-n Junction Diode & I-V Characteristics",
        description:
          "Diffusion and drift currents, depletion layer barrier potential (~0.7V for Silicon). Forward bias conduction and reverse bias breakdown.",
        keyFormula: "V_barrier ≈ 0.7 V (Si),  0.3 V (Ge)",
      },
      {
        id: "rectifiers",
        title: "Diode as a Rectifier",
        description:
          "Conversion of alternating current (AC) into pulsating direct current (DC) using half-wave (1 diode) and center-tapped or bridge full-wave rectifiers with capacitive smoothing filters.",
        keyFormula: "f_out(full-wave) = 2 · f_in",
      },
    ],
  },
];

// Helper functions for static generation & lookups
export function getClass11Chapters(): LearningChapter[] {
  return CLASS_11_CHAPTERS;
}

export function getClass12Chapters(): LearningChapter[] {
  return CLASS_12_CHAPTERS;
}

export function getChapterBySlug(
  classGrade: "class-11" | "class-12",
  slug: string
): LearningChapter | undefined {
  const list = classGrade === "class-11" ? CLASS_11_CHAPTERS : CLASS_12_CHAPTERS;
  return list.find((ch) => ch.slug === slug);
}

